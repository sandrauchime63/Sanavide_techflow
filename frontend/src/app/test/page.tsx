export default function TestPage() {
  return (
    <div className="min-h-screen bg-primary-500 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-primary-500 mb-4">
          Tailwind CSS Test
        </h1>
        <p className="text-gray-600">
          If you can see this styled properly, Tailwind is working!
        </p>
        <div className="mt-4 flex space-x-4">
          <button className="btn-primary">Primary Button</button>
          <button className="btn-secondary">Secondary Button</button>
        </div>
      </div>
    </div>
  );
}



