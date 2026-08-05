// src/services/UserService.js
import { db } from "../firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";

const userCache = {};

/**
 * Fetch one user by username.
 */
export const fetchUserByUsername = async (username) => {
  if (!username) return null;

  const cleanUsername = username.trim().toLowerCase();

  if (userCache[cleanUsername]) {
    return userCache[cleanUsername];
  }

  const usersRef = collection(db, "users");
  const q = query(usersRef, where("username", "==", cleanUsername));
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return null;
  }

  const userDoc = snapshot.docs[0];

  const userData = {
    id: userDoc.id,
    ...userDoc.data(),
  };

  userCache[cleanUsername] = userData;

  return userData;
};

/**
 * Get display name from username.
 */
export const fetchFullNameByUsername = async (username) => {
  const user = await fetchUserByUsername(username);

  if (!user) return username;

  return `${user.firstName || ""} ${user.lastName || ""}`.trim() || username;
};
