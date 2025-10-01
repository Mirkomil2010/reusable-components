import Button from "./components/buttons";

function App() {
  return (
    <>
      <div className="space-x-4 p-6">
        <Button>Default</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="ghost" size="sm">Ghost small</Button>
        <Button variant="link" size="md">Read more</Button>
        <Button full size="lg" className={"mt-2"}>Full width big</Button>
      </div>
    </>
  );
}

export default App;
