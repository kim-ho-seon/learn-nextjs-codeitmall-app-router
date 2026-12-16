import SearchForm from "./components/SearchForm";

export default function ProductLayout({children}) {
  return (
    <div>
      <SearchForm />
      <div style={{padding: "16px"}}>{children}</div>
    </div>
  );
}
