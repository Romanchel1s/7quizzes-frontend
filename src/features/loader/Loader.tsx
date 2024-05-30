import { Spinner } from "react-bootstrap";
import { useTranslation } from "react-i18next";

const Loader = () => {
  const { t } = useTranslation();
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "629px",
      }}
    >
      <Spinner animation="border" role="status">
        <span className="sr-only">{t("loading")}</span>
      </Spinner>
    </div>
  );
};

export default Loader;
