import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);
  };


  const deleteNotes = (ele) => {
    console.log(ele);

    const copyTask = [...task];
    copyTask.splice(ele, 1);
    setTask(copyTask);

  }


  const getNotes = (ele) => {
    console.log(ele.details);
    setTitle(ele.title);
    setDetails(ele.details);
  }

  return (
    <div className="h-screen w-full flex flex-col lg:flex-row">
      <div className="w-full lg:w-1/2 bg-gray-950 h-1/2 lg:h-screen flex flex-col p-5">
        <form
          onSubmit={submitHandler}
          className="w-full h-screen flex flex-col gap-5 items-center"
        >
          <input
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            className="bg-zinc-900 w-full border rounded-2xl border-blue-900 p-5 outline-none"
            type="text"
            placeholder="Enter Title"
          />
          <textarea
            onChange={(e) => setDetails(e.target.value)}
            value={details}
            className="bg-zinc-900 w-full border border-blue-900 rounded-3xl p-5 h-1/3 outline-none"
            placeholder="Write Notes Here...."
          ></textarea>
          <button
            type="submit"
            className="bg-green-700 px-6 py-3 w-fit rounded-2xl cursor-pointer outline-none hover:bg-white hover:text-black transition-all duration-200"
          >
            Save Notes
          </button>
        </form>
      </div>

      <div className="w-full lg:w-1/2 h-screen bg-gray-950 flex flex-col p-10 gap-5 justify-center">
        <h4 className="text-6xl font-bold text-gray-500">Recent Notes</h4>
        <div className="w-fit h-full flex flex-wrap gap-5 bg-gray-950 overflow-auto">
          {task.length > 0 ? (task.map((item, idx) => (
            <div key={idx}
                onClick={()=>getNotes(item)}
              className="w-45 h-55 cursor-pointer flex flex-col items-center gap-3 bg-cover overflow-hidden rounded-4xl
 bg-[url(https://static.vecteezy.com/system/resources/previews/009/384/616/non_2x/notebook-clipart-design-illustration-free-png.png)]
         bg-white"
            >
              <div className="text-white h-9 w-9 flex ml-30 mt-2 justify-center items-center bg-black rounded-full">
                <i onClick={()=>deleteNotes(idx)} className="ri-close-line text-2xl font-bold cursor-pointer"></i>
              </div>
              <p className="font-bold text-black text-2xl mt-2">{item.title}</p>
              <span className=" text-black text-xl text-wrap ml-5 mr-2">{item.details}</span>
            </div>
          ))):(
            <p className="w-full h-full text-3xl font-semibold text-gray-500 flex justify-center">No Notes Created Yet...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
