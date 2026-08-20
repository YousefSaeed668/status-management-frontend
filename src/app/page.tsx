import { getCurrentUser } from "./(auth)/actions";

export default async function Home() {
  const user = await getCurrentUser();

  return <div>{user?.email}</div>;
}
