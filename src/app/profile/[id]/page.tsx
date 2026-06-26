type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function UserProfile({ params }: Props) {
  const { id } = await params;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-3">Profile</h1>

      <hr className="w-1/2 border-gray-600 mb-6" />

      <p className="text-3xl">Profile Page</p>

      <span className="mt-4 rounded bg-amber-300 px-4 py-2 text-black">
        {id}
      </span>
    </div>
  );
}
