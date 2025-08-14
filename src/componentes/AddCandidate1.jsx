export default function AddCandidate() {
  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center bg-gray-900 text-white px-6 py-12">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <img
          alt="Your Company"
          src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
          className="mx-auto h-10 w-auto"
        />
        <h2 className="mt-10 text-center text-2xl font-bold tracking-tight">
          Add Candidate
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm space-y-6">
        {/* Import Controls */}
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-100 mb-2">
              Select Import Type
            </label>
            <select
              className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
              defaultValue="id"
            >
              <option value="id">Import by ID</option>
              <option value="value">Import by Value</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-100 mb-2">
              Enter ID or Value
            </label>
            <input
              type="text"
              required
              placeholder="Enter here..."
              className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
            />
          </div>

          <button
            type="submit"
            className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            Import
          </button>
        </form>
      </div>
    </div>
  );
}
