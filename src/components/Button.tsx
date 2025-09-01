interface ButtonProps extends React.PropsWithChildren {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}

function Button({ children, onClick }: ButtonProps) {
  return (
    <>
      <button onClick={onClick}>
        {children}
      </button>
    </>
  )
}

export default Button
