'use client'
import { useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import Image from "next/image";
import Link from "next/link";
import React, { FC, useState } from "react";
import { BiSearch, BiMessage } from "react-icons/bi";
import { FaWhatsapp } from "react-icons/fa";
import Loader from "../Loader/Loader";
import { useRouter } from "next/navigation";
import client1 from "../../../public/assests/client-1.jpg";
import client2 from "../../../public/assests/client-2.jpg";
import client3 from "../../../public/assests/client-3.jpg";

type Props = {};

const Hero: FC<Props> = (props) => {
  const { data, isLoading } = useGetHeroDataQuery("Banner", {});
  const [search, setSearch] = useState("");
  const router = useRouter();
  
  const handleSearch = () => {
    if (search === "") {
      return;
    } else {
      router.push(`/courses?title=${search}`);
    }
  };

  if (isLoading || !data) {
    return <Loader />;
  }

  return (
    <div className="w-full flex flex-col items-center lg:flex-row lg:items-center">
      <div className="absolute top-[100px] lg:top-[unset] lg:h-[700px] lg:w-[700px] md:h-[600px] md:w-[600px] h-[40vh] left-5 w-[40vh] hero_animation rounded-[50%] md:left-8 lg:left-14"></div>
      <div className="lg:w-[40%] flex lg:min-h-screen items-center justify-end pt-[60px] lg:pt-[0] z-10">
        <Image
          src={data.layout.banner.image.url}
          width={400}
          height={400}
          alt="Banner Image"
          className="object-contain md:max-w-[90%] w-[90%] lg:max-w-[85%] h-[auto] z-[10]"
        />
      </div>
      <div className="lg:w-[60%] flex flex-col items-center lg:mt-[0px] text-center lg:text-left mt-[150px]">
        <h2 className="dark:text-white text-[#000000c7] text-[30px] px-3 w-full lg:text-[70px] font-[600] font-Josefin py-2 lg:leading-[75px] lg:w-[60%] md:w-[78%]">
          {data.layout.banner.title}
        </h2>
        <br />
        <p className="dark:text-[#edfff4] text-[#000000ac] font-Josefin font-[600] text-[18px] lg:w-[55%] md:w-[78%]">
          {data.layout.banner.subTitle}
        </p>
        <br />
        <br />
        <div className="lg:w-[55%] md:w-[78%] w-[90%] h-[50px] bg-transparent relative">
          <input
            type="search"
            placeholder="Search Courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border dark:border-none dark:bg-[#575757] dark:placeholder:text-[#ffffffdd] rounded-[5px] p-2 w-full h-full outline-none text-[#0000004e] dark:text-[#ffffffe6] text-[20px] font-[500] font-Josefin"
          />
          <div
            className="absolute flex items-center justify-center w-[50px] cursor-pointer h-[50px] right-0 top-0 bg-[#39c1f3] rounded-r-[5px]"
            onClick={handleSearch}
          >
            <BiSearch className="text-white" size={30} />
          </div>
        </div>
        <br />
        <br />
        <div className="lg:w-[55%] md:w-[78%] w-[90%] flex items-center">
          <Image
            src={client1}
            alt="Client 1"
            className="rounded-full"
          />
          <Image
            src={client2}
            alt="Client 2"
            className="rounded-full ml-[-20px]"
          />
          <Image
            src={client3}
            alt="Client 3"
            className="rounded-full ml-[-20px]"
          />
          <p className="font-Josefin dark:text-[#edfff4] text-[#000000b3] lg:pl-3 text-[18px] font-[600]">
            500K+ People already trusted us.{" "}
            <Link
              href="/courses"
              className="dark:text-[#46e256] text-[crimson]"
            >
              View Courses
            </Link>{" "}
          </p>
        </div>
        <br />
      </div>
      {/* WhatsApp Contact Button */}
      <div className="fixed bottom-4 right-4 flex flex-col items-center justify-center space-y-2 animate-floating">
        <span className="text-white font-bold bg-green-500 px-4 py-2 rounded-md shadow-md">Contact Us on WhatsApp</span>
        <div className="flex items-center justify-center bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors">
          <a
            href="https://wa.me/94774396146"  // Replace with your WhatsApp number
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center"
          >
            <BiMessage className="h-12 w-12" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;