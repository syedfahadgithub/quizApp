import React, { useRef, useState } from 'react'
import { data } from './assets/data';


const App = () => {
  let [index, setIndex] = useState(0);
  let [question, setQuestion] = useState(data[index]);
  let [lock, setLock] = useState(false)
  let [score, setScore] = useState(0)
  let [result, setResult] = useState(false)

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);
  let optionArr = [option1, option2, option3, option4]
  let checkAns = (e, answer) => {
    if (lock === false) {

      if (question.answer === answer) {
        e.target.classList.add("bg-green-200", "border-green-800")
        setLock(true)
        setScore(prev => prev + 1)
      }
      else {
        e.target.classList.add("bg-red-200", "border-red-800")
        setLock(true)
        optionArr[question.answer - 1].current.classList.add("bg-green-200", "border-green-800")
      }
    }
  }
  let next = () => {
    if (lock === true) {
      if (index === data.length - 1) {
        setResult(true)
        return 0;
      }
      setIndex(index + 1);
      setQuestion(data[index])
      setLock(false)
      optionArr.map((option) => {
        option.current.classList.remove("bg-green-200", "border-green-800")
        option.current.classList.remove("bg-red-200", "border-red-800")
        return null;
      })
    }
    else {
      alert("PLEASE SELECT AN OPTION")
    }

  }
  const reset = () => {
    setIndex(0)
    setQuestion(data[0])
    setLock(false)
    setScore(0);
    setResult(false)
  }
  return (
    <div className='w-full h-screen flex items-center justify-center bg-blue-400'>
      <div className='w-[60vw] h-[80vh] bg-white rounded-lg'>
        <div className='px-10'>
          <h1 className='text-[3vw] text-zinc-900 font-bold '>Quiz App</h1>
          <div className='border-[1.5px] border-zinc-950 mb-5'></div>

          {(result === true) ? <><h1>You score {score} out Of {data.length}</h1> <button onClick={reset} className='hover:scale-105 transform-gpu duration-300 ease-out cursor-pointer w-[13vw] h-[6vh] bg-blue-600 text-zinc-100 border-none outline-none rounded-full font-bold text-2xl mt-5 flex items-center justify-center '>Reset</button></> : <> <div className="w-full bg-gray-200 rounded-full h-4 mb-4 overflow-hidden">
          </div>
            <h1 className='text-[1.3vw] text-zinc-900 font-semibold '>{index + 1}. {question.question}</h1>
            <div>
              <button ref={option1} onClick={(e) => { checkAns(e, 1) }} className='w-full h-[4vw] text-lg font-semibold flex items-center justify-start p-2 border-[1.5px] border-zinc-600 text-zinc-800  outline-none rounded-md '>{question.option1}</button>
              <button ref={option2} onClick={(e) => { checkAns(e, 2) }} className='w-full h-[4vw] text-lg font-semibold flex items-center justify-start p-2 border-[1.5px] border-zinc-600 text-zinc-800  outline-none rounded-md mt-5 '>{question.option2}</button>
              <button ref={option3} onClick={(e) => { checkAns(e, 3) }} className='w-full h-[4vw] text-lg font-semibold flex items-center justify-start p-2 border-[1.5px] border-zinc-600 text-zinc-800  outline-none rounded-md mt-5 '>{question.option3}</button>
              <button ref={option4} onClick={(e) => { checkAns(e, 4) }} className='w-full h-[4vw] text-lg font-semibold flex items-center justify-start p-2 border-[1.5px] border-zinc-600 text-zinc-800  outline-none rounded-md mt-5'>{question.option4}</button>
            </div>
            <div className='flex flex-col items-center justify-center gap-2'>
              <button onClick={next} className='hover:scale-105 transform-gpu duration-300 ease-out cursor-pointer w-[13vw] h-[6vh] bg-blue-600 text-zinc-100 border-none outline-none rounded-full font-bold text-2xl mt-5 flex items-center justify-center '>Next</button>
              <p className='text-md font-semibold text-zinc-900'>{index + 1} of {data.length} Questions</p>
            </div> </>}
        </div>
      </div>
    </div>
  )
}

export default App;