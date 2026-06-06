const Button = (props) => {
  return (
    <span className='bg-rose-600 text-white md:px-2.5 md:py-1 rounded-md mtext-sm font-bold hover:bg-rose-800 md:text-sm text-xs px-2 py-0.5' >{props.value}</span>
  )
}

export default Button
