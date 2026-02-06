import { useId } from "react";
import { FriendsIcon, HomeIcon, LibraryIcon, SearchIcon } from "../../icons";
import listImage from "../../assets/list_image.png";
import cls from "./Header.module.css";

export const Header = () => {
  const inputId = useId();

  return (
    <div className={cls.header}>
      <div className={cls.titleContainer}>
        <h1>MovieList</h1>
      </div>

      <div className={cls.controlsContainer}>
        <div className={cls.inputContainer} tabIndex="0" aria-label="search input">
          <label htmlFor={inputId}>
            <SearchIcon />
          </label>
          <input type="text" id={inputId} placeholder="Search" />
        </div>
        <div className={cls.controlElement} tabIndex="0" aria-label="home link">
          <HomeIcon />
          <span>Home</span>
        </div>
        <div className={cls.controlElement} tabIndex="0" aria-label="library link">
          <LibraryIcon />
          <span>Library</span>
        </div>
        <div className={cls.controlElement} tabIndex="0" aria-label="friends link">
          <FriendsIcon />
          <span>Friends</span>
        </div>
      </div>

      <div className={cls.myLists}>
        <h4 className={cls.myListsTitle}>MY LISTS</h4>
        <div className={cls.list}>
          <img src={listImage} alt="list image" />
          <span>Shounen</span>
        </div>
        <div className={cls.list}>
          <img src={listImage} alt="list image" />
          <span>Fantasy</span>
        </div>
        <div className={cls.list}>
          <img src={listImage} alt="list image" />
          <span>DCU</span>
        </div>
        <div className={cls.list}>
          <img src={listImage} alt="list image" />
          <span>sci fi</span>
        </div>
        <button>+ Create list</button>
      </div>
    </div>
  );
};
