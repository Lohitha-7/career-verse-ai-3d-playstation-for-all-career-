import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { DISTRICTS } from '../data/careerKnowledge';
import type { CareerId, SavedCareerVerseState } from '../types/career';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export interface CloudCareerNote {
  id: string;
  ownerUid: string;
  careerId: CareerId;
  title: string;
  body: string;
  updatedAt?: string;
}

export function observeAuth(callback: (user: User | null) => void): Unsubscribe {
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

export async function signOutFromGoogle(): Promise<void> {
  await signOut(auth);
}

function sanitizeWorkspacePayload(uid: string, email: string | null, state: SavedCareerVerseState) {
  const safeTarget =
    state.profile.targetCareer === 'unsure' || DISTRICTS[state.profile.targetCareer]
      ? state.profile.targetCareer
      : 'software';

  return {
    ownerUid: uid,
    displayName: (state.profile.name || 'Explorer').trim().slice(0, 80),
    ...(email ? { email: email.slice(0, 160) } : {}),
    stage: state.profile.stage,
    targetCareer: safeTarget,
    gender: state.profile.gender,
    jacketColor: (state.profile.jacketColor || '#0F3B4C').slice(0, 16),
    visorColor: (state.profile.visorColor || '#00F5D4').slice(0, 16),
    language: state.profile.language,
    onboarded: Boolean(state.profile.onboarded),
    exploredZones: state.exploredZones.slice(0, 10),
    talkedAvatars: state.talkedAvatars.slice(0, 10),
    shiftResults: state.shiftResults || {},
    reflections: state.reflections || {},
    dsProgress: state.dsProgress || {},
  };
}

export async function saveWorkspaceToFirestore(
  uid: string,
  email: string | null,
  state: SavedCareerVerseState
): Promise<void> {
  const docPath = `users/${uid}`;
  const docRef = doc(db, 'users', uid);
  const payload = sanitizeWorkspacePayload(uid, email, state);

  try {
    const existing = await getDoc(docRef);
    if (existing.exists()) {
      await setDoc(
        docRef,
        {
          ...payload,
          createdAt: existing.data().createdAt ?? serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } else {
      await setDoc(docRef, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export function subscribeWorkspace(
  uid: string,
  onWorkspace: (data: Partial<SavedCareerVerseState> | null) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const docPath = `users/${uid}`;
  return onSnapshot(
    doc(db, 'users', uid),
    (snapshot) => {
      if (!snapshot.exists()) {
        onWorkspace(null);
        return;
      }
      const d = snapshot.data();
      onWorkspace({
        profile: {
          name: typeof d.displayName === 'string' ? d.displayName : 'Explorer',
          stage: d.stage ?? 'college',
          targetCareer: d.targetCareer ?? 'software',
          gender: d.gender ?? 'male',
          jacketColor: d.jacketColor ?? '#0F3B4C',
          visorColor: d.visorColor ?? '#00F5D4',
          language: d.language ?? 'en',
          onboarded: Boolean(d.onboarded),
        },
        exploredZones: Array.isArray(d.exploredZones) ? d.exploredZones : [],
        talkedAvatars: Array.isArray(d.talkedAvatars) ? d.talkedAvatars : [],
        shiftResults: d.shiftResults ?? {},
        reflections: d.reflections ?? {},
        dsProgress: d.dsProgress ?? undefined,
      });
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, docPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeCareerNotes(
  uid: string,
  onNotes: (notes: CloudCareerNote[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const colPath = `users/${uid}/notes`;
  const q = query(collection(db, 'users', uid, 'notes'), orderBy('updatedAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const list: CloudCareerNote[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ownerUid: String(data.ownerUid || uid),
          careerId: (data.careerId as CareerId) || 'software',
          title: String(data.title || ''),
          body: String(data.body || ''),
          updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate().toISOString() : undefined,
        };
      });
      onNotes(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, colPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function saveCareerNoteToFirestore(
  uid: string,
  careerId: CareerId,
  title: string,
  body: string
): Promise<void> {
  const safeId = `note_${careerId}_${Date.now()}`;
  const docPath = `users/${uid}/notes/${safeId}`;
  const cleanTitle = title.trim().slice(0, 120);
  const cleanBody = body.trim().slice(0, 2000);
  if (!cleanTitle || !cleanBody) return;

  try {
    await setDoc(doc(db, 'users', uid, 'notes', safeId), {
      ownerUid: uid,
      careerId,
      title: cleanTitle,
      body: cleanBody,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function deleteCareerNoteFromFirestore(uid: string, noteId: string): Promise<void> {
  const docPath = `users/${uid}/notes/${noteId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'notes', noteId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
