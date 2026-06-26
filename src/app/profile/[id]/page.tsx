type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function UserProfile({ params }: Props) {
    const { id } = await params;
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="font-bold">Profile</h1>
      <hr />
      <p className="text-4xl">
        profile page
        <span className="bg-amber-300 text-black p-2 ml-2 rounded">{id}</span>
      </p>
    </div>
  );
}
