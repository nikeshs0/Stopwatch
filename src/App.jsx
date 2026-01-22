import React, { useState } from "react";

const App = () => {
  let [centiSec, setCentiSec] = useState(0);
  let [second, setSecond] = useState(0);
  let [minutes, setMinutes] = useState(0);
  let [start, setStart] = useState(true);

  let a;
  function updateCenti() {
    setStart((start = !start));
    setCentiSec((centiSec = 0));
    a = setInterval(() => {
      setCentiSec(++centiSec);
       if (centiSec > 2) {
        setCentiSec((centiSec = 0));
        clearInterval(a);
        updateSec(true);
        updateCenti();
       }
    }, 1000);
  }

  function updateSec(boolSec) {
    if(boolSec==true){
      setSecond((++second));
      if(second > 2) {
        setSecond((second = 0));
        updateMin();
        updateSec(false);
      }
      else{
        setSecond(0)
      }
    }
    
  }

  function updateMin() {
    setMinutes(++minutes);
    setCentiSec((centiSec = 0));
    setSecond((second = 0));
  }

  function resetTime() {
    clearInterval(a);
  }

  return (
    <>
      <div className="h-screen w-full flex items-center justify-center">
        <div className="bg-gray-500 w-[80%] h-[70%] flex flex-col gap-9 items-center justify-center rounded-4xl">
          <p className="text-4xl text-white">Stop Watch:</p>
          <div className="flex flex-col gap-9 items-center justify-center w-full">
            <div className="flex gap-9 items-center justify-center h-50">
              <div className="flex flex-col items-center text-white">
                <h1 className="text-9xl font-bold">
                  {" "}
                  {String(minutes).padStart(2, "0")}
                </h1>
                <p>Minutes</p>
              </div>
              <div className="text-white">
                <h1 className="text-9xl mb-10 font-bold">:</h1>
              </div>
              <div className="flex flex-col items-center text-white">
                <h1 className="text-9xl font-bold" id="sec">
                  {String(second).padStart(2, "0")}
                </h1>
                <p>Seconds</p>
              </div>
              <div className="text-white">
                <h1 className="text-9xl mb-10 font-bold">:</h1>
              </div>
              <div className="flex flex-col items-center text-white">
                <h1 className="text-9xl font-bold" id="sentiSec">
                  {String(centiSec).padStart(2, "0")}
                </h1>
                <p>CentiSeconds</p>
              </div>
            </div>
            <div className="flex gap-9 items-center justify-center">
              <button
                className="h-12 w-25 bg-black text-white rounded-full"
                onClick={updateCenti}
              >
                {start ? "Start" : "Pause"}
              </button>
              <button
                className="h-12 w-25 bg-green-300 rounded-full"
                onClick={resetTime}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
