type Props = {
  text?: string;
};

function Loader({ text = "Loading..." }: Props) {
  return (
    <div className="loader" role="status">
      <span className="spinner" aria-hidden="true"></span>
      <span>{text}</span>
    </div>
  );
}

export default Loader;
