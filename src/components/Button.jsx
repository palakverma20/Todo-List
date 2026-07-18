const Button = (props) => {
  return (
    <span className='bg-emerald-800 text-white md:px-2.5 md:py-2 px-2 py-1.5 rounded-md font-bold hover:bg-emerald-600 md:text-sm text-xs' >{props.value}</span>
  )
}

export default Button
