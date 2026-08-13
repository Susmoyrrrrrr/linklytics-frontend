import { useEffect } from "react";
import { useParams } from "react-router-dom";

const RedirectPage = () => {
  const { shortUrl } = useParams();

  useEffect(() => {
    window.location.replace(
      `${import.meta.env.VITE_BACKEND_URL}/${shortUrl}`
    );
  }, [shortUrl]);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <h2 className="text-xl font-semibold">
        Redirecting...
      </h2>
    </div>
  );
};

export default RedirectPage;