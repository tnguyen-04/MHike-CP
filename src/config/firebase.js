import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
    databaseURL: "https://m-hike-40d35-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "m-hike-40d35",
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
export default app;