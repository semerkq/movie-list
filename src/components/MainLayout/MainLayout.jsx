import { Header } from "../Header";
import cls from "./MainLayout.module.css";

export const MainLayout = () => {
  return (
    <div className={cls.mainLayout}>
      <Header />
    </div>
  );
};
