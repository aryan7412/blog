import React from 'react'

type HeadingProps = {
  text: string
}

const Heading: React.FC<HeadingProps> = ({ text }) => {
  return (
    <div className="mt-4">
      <p className="font-extrabold leading-none tracking-tight text-[12.4rem] ml-22">
        {text}
      </p>
    </div>
  )
}

export default Heading
