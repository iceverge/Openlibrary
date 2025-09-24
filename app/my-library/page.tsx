import MyLibrary from "@/components/feature/MyLibrary";
import SearchBox from "@/components/feature/SearchBox";

const Page = () => {
  return (
    <div className="container">
      <SearchBox />
      <div className="page-title">My Library</div>
      <div className="content">
        <MyLibrary />
      </div>
    </div>
  );
};

export default Page;
