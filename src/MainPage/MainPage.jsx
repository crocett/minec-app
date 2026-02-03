import React, { useState} from 'react'
import './MainPage.css'

export default function MainPage() {
    const [position, setPosition] = useState({x:0, y:0})
    const [visible, setVisible] = useState(true);
    const [isEscape, setEscape] = useState(false)
    const [yay, setYay] = useState(false)

    const moveBtn = () => {

if (!isEscape) {
    setEscape(true)
    
}

        const newX = Math.random()*70;
        const newY = Math.random()*70;
        setPosition({x:newX, y:newY})
    }
    const DeleteBtn = () =>{
        setVisible(false);
    }
    const Yay = () =>{
        setYay(true)
        setVisible(false);

    }

  return (
    <div className='main-block'>
        <h1 className='name'>Будешь играть со мной в майн?</h1>

        <div className='btn-block'
        >
        <button className='yes-btn'
        onClick={Yay}
        >Да</button>
        {visible&&<button className='no-btn'
                 onMouseEnter={moveBtn}
                 onClick={DeleteBtn}
                 style={{  
                    position: isEscape?'absolute' : 'static',   
                    left: isEscape? `${position.x}%` : 'auto',
                    top: isEscape? `${position.y}%` : 'auto',
                    transform: isEscape ? 'translate(-50%, -50%)' : 'none',
                    zIndex: isEscape ? 10 : 'auto',}}
                >Нет</button>}
        </div>  
        {yay&&<h1 className='yay'>Пойдем</h1>}
    </div>
  )
}

