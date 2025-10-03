function App() {
  return (
    <div className="font-sans w-full">
      {/* Navbar Tabs */}
<div className="flex border-b border-gray-300 bg-white shadow-sm rounded-t-xl">
  {/* Tab - Details */}
  <button className="px-6 py-3 text-sm font-medium text-gray-600 cursor-pointer hover:text-blue-600 hover:border-blue-400 border-b-2 border-transparent">
    Detail
  </button>

  {/* Tab - Attachments */}
  <button className="px-6 py-3 text-sm font-medium text-gray-600 cursor-pointer hover:text-blue-600 hover:border-blue-400 border-b-2 border-transparent">
    Attachments
  </button>

  {/* Tab - Activity */}
  <button className="px-6 py-3 text-sm font-medium text-gray-600 cursor-pointer hover:text-blue-600 hover:border-blue-400 border-b-2 border-transparent">
    Activity
  </button>
</div>

      <div className="w-full flex flex-col lg:flex-row justify-center p-5 gap-5">
        
        {/* LEFT SIDE (75%) */}
        <div className="w-full lg:w-3/4">
          <form action="" className="w-full space-y-4">
            
            {/* Title */}
            <div>
              <p className="text-gray-500 ml-2 mb-1">Title</p>
              <input
                type="text"
                placeholder="e.g., Fix checkout total rounding"
                className="m-2 p-4 w-full rounded-xl border border-gray-200 
                text-black placeholder-gray-600 h-10 focus:border-blue-400 cursor-text"
              />
            </div>

            {/* Type & Priority */}
            <div className="flex flex-col lg:flex-row w-full gap-3">
              <div className="w-full lg:w-1/2">
                <p className="text-gray-500 ml-2 mb-1">Type</p>
                <input
                  type="text"
                  placeholder="Bug"
                  className="m-2 p-4 w-full rounded-xl border border-gray-200 
                  text-black placeholder-gray-600 h-10 focus:border-blue-400 cursor-text"
                />
              </div>
              <div className="w-full lg:w-1/2">
                <p className="text-gray-500 ml-2 mb-1">Priority</p>
                <input
                  type="text"
                  placeholder="P1"
                  className="m-2 p-4 w-full rounded-xl border border-gray-200 
                  text-black placeholder-gray-600 h-10 focus:border-blue-400 cursor-text"
                />
              </div>
            </div>

            {/* Assignee & Reporter */}
            <div className="flex flex-col lg:flex-row w-full gap-3">
              <div className="w-full lg:w-1/2">
                <p className="text-gray-500 ml-2 mb-1">Assignee</p>
                <input
                  type="text"
                  placeholder="Unassigned"
                  className="m-2 p-4 w-full rounded-xl border border-gray-200 
                  text-black placeholder-gray-600 h-10 focus:border-blue-400 cursor-text"
                />
              </div>
              <div className="w-full lg:w-1/2">
                <p className="text-gray-500 ml-2 mb-1">Reporter</p>
                <input
                  type="text"
                  placeholder="Alex Chen"
                  className="m-2 p-4 w-full rounded-xl border border-gray-200 
                  text-black placeholder-gray-600 h-10 focus:border-blue-400 cursor-text"
                />
              </div>
            </div>

            {/* Status & Sprint */}
            <div className="flex flex-col lg:flex-row w-full gap-3">
              <div className="w-full lg:w-1/2">
                <p className="text-gray-500 ml-2 mb-1">Status</p>
                <input
                  type="text"
                  placeholder="Backlog"
                  className="m-2 p-4 w-full rounded-xl border border-gray-200 
                  text-black placeholder-gray-600 h-10 focus:border-blue-400 cursor-text"
                />
              </div>
              <div className="w-full lg:w-1/2">
                <p className="text-gray-500 ml-2 mb-1">Sprint</p>
                <input
                  type="text"
                  placeholder="Current sprint (2w)"
                  className="m-2 p-4 w-full rounded-xl border border-gray-200 
                  text-black placeholder-gray-600 h-10 focus:border-blue-400 cursor-text"
                />
              </div>
            </div>

            {/* Labels */}
            <div>
              <p className="text-gray-500 ml-2 mb-1">Labels</p>
              <input
                type="text"
                placeholder="UI, Backend, Critical"
                className="m-2 p-4 w-full rounded-xl border border-gray-200 
                text-black placeholder-gray-600 h-10 focus:border-blue-400 cursor-text"
              />
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-500 ml-2 mb-1">Description</p>
              <textarea
                placeholder="Step to reproduce, expected vs actual......"
                className="m-2 p-4 w-full h-40 rounded-xl border border-gray-200 
                text-black placeholder-gray-600 focus:border-blue-400 cursor-text"
              />
            </div>

            {/* Labels Buttons */}
            <div className="my-4">
              <p className="text-gray-500 ml-2 mb-2">Labels</p>
              <div className="flex flex-wrap gap-2 ml-2">
                <button className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm cursor-pointer hover:bg-gray-200">
                  checkout
                </button>
                <button className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm cursor-pointer hover:bg-gray-200">
                  bug
                </button>
                <button className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm cursor-pointer hover:bg-gray-200">
                  priority-p1
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className=" p-4 bg-white">
              <p className="font-semibold text-gray-800 mb-3">Recent Activity</p>
              <div className="space-y-3 text-sm">
                
                {/* First Activity */}
                <div className="flex gap-2 items-center">
                  <img
                    src="https://i.pravatar.cc/40?img=5"
                    alt="Maria"
                    className="w-8 h-8 rounded-full cursor-pointer hover:opacity-80"
                  />
                  <p>
                    <span>Maria added label</span> 
                    <button className="px-2 py-1 rounded-lg bg-gray-100 text-gray-700 text-xs cursor-pointer hover:bg-gray-200">
                      bug
                    </button>
                  </p>
                </div>

                {/* Second Activity */}
                <div className="flex gap-2 items-center">
                  <img
                    src="https://i.pravatar.cc/40?img=8"
                    alt="John"
                    className="w-8 h-8 rounded-full cursor-pointer hover:opacity-80"
                  />
                  <p>John changed status to Backlog</p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end mt-5">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md font-semibold cursor-pointer"
              >
                Submit Issue
              </button>
            </div>

          </form>
        </div>

        {/* RIGHT SIDE (25%) */}
        <div className="w-full lg:w-1/4 space-y-4">
          
         {/* Issue Metadata */}
<div className="border border-gray-400 rounded-xl p-5 bg-blue-50 shadow-md">
  <div className="w-full flex justify-between items-center mb-4">
    <p className="font-semibold text-gray-800">Issue Metadata</p>
    <button className="bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-full px-3 py-1 text-sm cursor-pointer">
      Auto
    </button>
  </div>

  <div className="space-y-4">
    <div className="flex w-full gap-3">
      <div className="w-1/2">
        <p className="text-gray-600 ml-2 mb-1">Estimate</p>
        <input
          type="text"
          placeholder="3 pts"
          className="m-2 p-3 w-full rounded-xl border bg-white border-gray-300 
          text-black placeholder-gray-600 h-10 cursor-text focus:border-blue-400 hover:border-blue-300"
        />
      </div>
      <div className="w-1/2">
        <p className="text-gray-600 ml-2 mb-1">Due date</p>
        <input
          type="text"
          placeholder="2025-10-12"
          className="m-2 p-3 w-full rounded-xl border bg-white border-gray-300 
          text-black placeholder-gray-600 h-10 cursor-text focus:border-blue-400 hover:border-blue-300"
        />
      </div>
    </div>

    <div className="flex w-full gap-3">
      <div className="w-1/2">
        <p className="text-gray-600 ml-2 mb-1">Epic</p>
        <input
          type="text"
          placeholder="Checkout UX"
          className="m-2 p-3 w-full rounded-xl border bg-white border-gray-300 
          text-black placeholder-gray-600 h-10 cursor-text focus:border-blue-400 hover:border-blue-300"
        />
      </div>
      <div className="w-1/2">
        <p className="text-gray-600 ml-2 mb-1">Environment</p>
        <input
          type="text"
          placeholder="Production"
          className="m-2 p-3 w-full rounded-xl border bg-white border-gray-300 
          text-black placeholder-gray-600 h-10 cursor-text focus:border-blue-400 hover:border-blue-300"
        />
      </div>
    </div>
  </div>
</div>


          {/* File Upload */}
          <div className="m-2 p-3 rounded-xl border-dotted border border-gray-400 flex items-center gap-2 cursor-pointer hover:bg-gray-100">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlA7_zmF0UYbEJBXHQw241ufrHfaAt0VOYfg&s"
              alt="upload"
              className="w-5 h-5"
            />
            <p className="text-gray-600 text-sm">Drop files to upload or browse</p>
          </div>

          {/* Quick Actions */}
          <div className="border border-gray-400 rounded-xl p-5 bg-blue-50 shadow-md">
            <div className="w-full flex justify-between items-center mb-4">
              <p className="font-semibold text-gray-800">Quick Actions</p>
            </div>

            <div className="flex w-full gap-3">
              <div className="w-1/2 p-2 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-100">
                <div className="flex items-center gap-2">
                  <img
                    src="https://www.iconpacks.net/icons/2/free-send-icon-4008-thumb.png"
                    alt="notify"
                    className="w-4 h-4"
                  />
                  <p>Notify</p>
                </div>
                <p className="text-sm text-gray-600">Slack</p>
              </div>

              <div className="w-1/2 p-2 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-100">
                <div className="flex items-center gap-2">
                  <img
                    src="https://www.pngmart.com/files/23/Link-Icon-PNG-Pic.png"
                    alt="link"
                    className="w-4 h-4"
                  />
                  <p>Link PR</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
