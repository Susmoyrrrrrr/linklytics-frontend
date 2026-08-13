import React, { useState } from "react";
import { useStoreContext } from "../../contextApi/ContextApi";
import { useForm } from "react-hook-form";
import TextField from "../TextField";
import { Tooltip } from "@mui/material";
import { RxCross2 } from "react-icons/rx";
import api from "../api/api";
import toast from "react-hot-toast";


const CreateNewShorten = ({ setOpen, refetch }) => {

  const { token } = useStoreContext();

  const [loading, setLoading] = useState(false);


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      originalUrl: "",
    },
    mode: "onTouched",
  });



  const createShortUrlHandler = async (formData) => {

    setLoading(true);

    try {

      const { data: res } = await api.post(
        "/api/urls/shorten",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );


      const shortenUrl =
        `${import.meta.env.VITE_REACT_FRONT_END_URL}/s/${res.shortUrl}`;


      await navigator.clipboard.writeText(shortenUrl);


      toast.success("Short URL Copied to Clipboard", {
        position: "bottom-center",
        className: "mb-5",
        duration: 3000,
      });



      if (refetch) {
        await refetch();
      }


      reset();

      setOpen(false);


    } catch (error) {

      console.error(error);

      toast.error(
        error.response?.data?.message ||
        "Failed to create Short URL",
        {
          position: "bottom-center",
          duration: 3000,
        }
      );


    } finally {

      setLoading(false);

    }

  };



  return (

    <div className="relative">

      <h1 className="text-xl font-semibold text-slate-800">
        Create New Shorten URL
      </h1>


      <hr className="mt-2 sm:mb-5 mb-3 text-slate-950" />


      <form onSubmit={handleSubmit(createShortUrlHandler)}>


        <TextField
          label="Enter URL"
          required
          id="originalUrl"
          placeholder="https://example.com"
          type="url"
          message="URL is required"
          register={register}
          errors={errors}
        />



        <button
          type="submit"
          disabled={loading}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 font-semibold text-white w-32 py-2 rounded-md my-3 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >

          {loading ? "Loading..." : "Create"}

        </button>



        {!loading && (

          <Tooltip title="Close">

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-2 top-2"
            >

              <RxCross2 className="text-slate-800 text-3xl" />

            </button>

          </Tooltip>

        )}


      </form>

    </div>

  );
};


export default CreateNewShorten;