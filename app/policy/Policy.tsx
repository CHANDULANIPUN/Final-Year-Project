import React from "react";
import { styles } from "../styles/style";

type Props = {};

const Policy = (props: Props) => {
  return (
    <div>
      <div
        className={
          "w-[95%] 800px:w-[92%] m-auto py-2 text-black dark:text-white px-3"
        }
      >
        <h1 className={`${styles.title} !text-start pt-2`}>
          Platform Terms and Condition
        </h1>
        <ul style={{ listStyle: "unset", marginLeft: "15px" }}>
          <p className="py-2 ml-[-15px] text-[16px] font-Poppins leading-8 whitespace-pre-line">
            At LearnQuest, we are committed to protecting your privacy and
            ensuring that your personal information is handled in a safe and
            responsible manner. This Privacy Policy outlines how we collect,
            use, disclose, and safeguard your information when you visit our
            website or use our services. 1. Information We Collect Personal
            Information: We may collect personal information such as your name,
            email address, phone number, payment details, and other identifying
            information when you register for an account, enroll in a course,
            make a purchase, or contact us for support. Non-Personal
            Information: We may collect non-personal information about your use
            of our website, such as your IP address, browser type, operating
            system, pages visited, and the dates and times of your visits. This
            information is collected through cookies and similar tracking
            technologies.
          </p>
          <br />
          <p className="py-2 ml-[-15px] text-[16px] font-Poppins leading-8 whitespace-pre-line">
            2. How We Use Your Information We may use the information we collect
            for various purposes, including: 
            Providing Services: To provide you
            with access to our courses, resources, and customer support.
            Improving Our Services: To understand how our services are used and
            to enhance your user experience. 
            Communication: To send you updates,
            newsletters, marketing materials, and other information that may be
            of interest to you. Processing Transactions: To process payments and
            manage your account. Legal Compliance: To comply with legal
            obligations and protect our rights and interests.
          </p>
          <br />
          <p className="py-2 ml-[-15px] text-[16px] font-Poppins leading-8 whitespace-pre-line">
            3. Sharing Your Information We do not sell, rent, or share your
            personal information with third parties for their marketing
            purposes. We may share your information with: Service Providers: We
            may share your information with trusted service providers who assist
            us in operating our website, conducting our business, or providing
            services to you. Legal Authorities: We may disclose your information
            if required by law or if we believe that such action is necessary to
            comply with a legal obligation, protect and defend our rights or
            property, or prevent fraud and other illegal activities. 4. Data
            Security We implement appropriate technical and organizational
            measures to protect your personal information from unauthorized
            access, alteration, disclosure, or destruction. However, please be
            aware that no method of transmission over the internet or electronic
            storage is 100% secure, and we cannot guarantee absolute security.
          </p>
          <br />
          <p className="py-2 ml-[-15px] text-[16px] font-Poppins leading-8 whitespace-pre-line">
            5. Your Rights You have the right to access, update, correct, or
            delete your personal information. You may also have the right to
            restrict or object to the processing of your personal information or
            request the portability of your data. To exercise these rights,
            please contact us using the information provided below. 6. Cookies
            and Tracking Technologies We use cookies and similar tracking
            technologies to enhance your browsing experience, analyze site
            traffic, and understand where our visitors are coming from. You can
            control the use of cookies at the individual browser level. If you
            reject cookies, you may still use our site, but your ability to use
            some features or areas of our site may be limited. 7. Third-Party
            Links Our website may contain links to third-party websites. We are
            not responsible for the privacy practices or content of those sites.
            We encourage you to review the privacy policies of any third-party
            sites you visit. 8. Children’s Privacy Our services are not intended
            for children under the age of 13. We do not knowingly collect
            personal information from children under 13. If we become aware that
            we have inadvertently collected personal information from a child
            under 13, we will take steps to delete such information. 9. Changes
            to This Privacy Policy We may update this Privacy Policy from time
            to time to reflect changes in our practices or for other
            operational, legal, or regulatory reasons. We encourage you to
            review this page periodically for the latest information on our
            privacy practices.
          </p>
          <br />
          <p className="py-2 ml-[-15px] text-[16px] font-Poppins leading-8 whitespace-pre-line">
            10. Contact Us If you have any questions or concerns about this
            Privacy Policy or our privacy practices, please contact us at:
            Email: privacy@learnquest.com 
            Address: Colombo 10 By using our website and services, you
            consent to the terms of this Privacy Policy. Thank you for choosing
            LearnQuest!
          </p>
        </ul>
      </div>
    </div>
  );
};

export default Policy;
