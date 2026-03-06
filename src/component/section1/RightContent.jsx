import React from 'react'
import Rightcard from './Rightcard'

const RightContent = () => {
  const cards = [
  {
    id: 1,
    img: "https://i.pinimg.com/1200x/6b/a4/64/6ba464b7dc2bdc244f2abd5774084061.jpg",
    content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem soluta, asperiores obcaecati similique saepe,.the feoo ..",
    button: "Read More",
    arrow: ""
  },
  {
    id: 2,
    img: "https://i.pinimg.com/736x/55/05/cf/5505cf93ae2968bae8f99edb61220fa3.jpg",
    content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem soluta, asperiores obcaecati similique saepe,.the feoo .",
    button: "Explore",
    arrow: ""
  },
  {
    id: 3,
    img: "https://i.pinimg.com/736x/82/15/6e/82156efb97036511e62c4e3156e823da.jpg",
    content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem soluta, asperiores obcaecati similique saepe,.the feoo .",
    button: "View",
    arrow: ""
  }
];

  return (
    <div className='h-full w-3/4  p-5 flex gap-5'>
      {cards.map(function(card){
        return <Rightcard id={card.id} content={card.content} button={card.button} img={card.img} />
      })
  
      }
      
    </div>
  )
}

export default RightContent