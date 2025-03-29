import React from "react";
import { styles } from "../styles/style";

const About = () => {
  return (
    <div className="text-black dark:text-white">
      <br />
      <h1 className={`${styles.title} 800px:!text-[45px]`}>
        What is <span className="text-gradient">LearnQuest?</span>
      </h1>

      <br />
      <div className="w-[95%] 800px:w-[85%] m-auto">
        <p className="text-[18px] font-Poppins">
          Are you ready to transform your learning journey and reach new heights
          in your personal and professional development? Welcome to LearnQuest,
          the ultimate destination for individuals and organizations seeking
          top-tier education in technology and business.
          <br />
          <br />
          As the driving force behind LearnQuest, I understand the complexities
          and demands of today’s ever-evolving industries. That’s why we’ve
          built LearnQuest — to provide learners with the essential skills and
          knowledge they need to excel and thrive in their careers.
          <br />
          <br />
          Our platform is a rich repository of high-quality, in-depth courses
          covering a wide array of topics, from cloud computing and
          cybersecurity to data science and project management. But that is just
          the beginning. We also offer flexible learning options, including live
          virtual classes, self-paced modules, and hands-on workshops, ensuring
          that everyone can learn in the way that suits them best.
          <br />
          <br />
          At LearnQuest, we firmly believe that education should be accessible
          to all. That is why we offer competitive pricing, making it possible
          for anyone, regardless of their financial situation, to gain the
          skills they need to succeed.
          <br />
          <br />
          But LearnQuest is more than just a learning platform — it is a vibrant
          community of learners, educators, and professionals dedicated to
          continuous improvement and mutual support. Whether you are just
          starting your journey or looking to advance your career, our community
          is here to encourage and support you every step of the way.
          <br />
          <br />
          With LearnQuest, there is no limit to what you can achieve. Our
          comprehensive courses, expert instructors, and supportive community
          provide everything you need to reach your goals and make a significant
          impact in your field.
          <br />
          <br />
          So, what are you waiting for? Join the LearnQuest community today, and
          let’s elevate your career together! With our diverse range of courses,
          expert guidance, and collaborative community, the opportunities are
          endless.
        </p>
        <br />
        <span className="text-[22px]">Chandula Nipun Jayarathna</span>
        <h5 className="text-[18px] font-Poppins">
          Founder and CEO of LearnQuest
        </h5>
        <br />
        <br />
        <br />
      </div>
    </div>
  );
};

export default About;
