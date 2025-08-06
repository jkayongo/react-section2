export default function Jokes(props) {
    console.log(props);
  return (
    <>
      {props.setup && <p className="setup">setup: {props.setup}</p>}
      <p className="punchline">punchline: {props.punchline}</p>
      <hr />
    </>
  );
}
