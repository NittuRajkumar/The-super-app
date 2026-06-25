function ErrorMessage({ message }) {
  return (
    <div className="rounded-2xl border border-rose-500 bg-rose-500/10 p-4 text-sm text-rose-100">
      {message}
    </div>
  )
}

export default ErrorMessage
