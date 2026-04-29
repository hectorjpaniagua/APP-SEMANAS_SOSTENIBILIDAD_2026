import { db } from '../firebaseConfig'; // config file
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

export const useAgenda = () => {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "agenda"), orderBy("time", "asc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const docs = [];
      querySnapshot.forEach((doc) => {
        docs.push({ id: doc.id, ...doc.data() });
      });
      setSessions(docs);
    });
    return () => unsubscribe();
  }, []);

  return sessions;
};