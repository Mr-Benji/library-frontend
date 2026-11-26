function LibraryButton({ buttonName, buttonAction }) {
  return (
    <button onClick={buttonAction}>
      {buttonName}
    </button>
  )
}

export default LibraryButton
