import React from "react";

const TweetCard = ({
  userName,
  handle,
  avatarUrl,
  content,
  tweetImage,
  postUrl,
  isVerified = true,
}) => {
  return (
    <div className="bg-white border-2  border-gray-300 rounded-xl p-4 mb-2 w-full inline-block h-fit max-w-sm transition-shadow hover:shadow-2xl break-inside-avoid">
      {/* Header Profile Section */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
            {avatarUrl ? (
              <a
                className="cursor-pointer"
                href="https://twitter.com/nirudhuuu"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={avatarUrl}
                  alt={avatarUrl}
                  className="w-full h-full object-cover object-[80%_50%]"
                />
              </a>
            ) : (
              <div className="w-full h-full bg-gray-300" />
            )}
          </div>

          {/* Name & Handle */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <a
                href={`https://twitter.com/${handle}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="font-bold text-[#0f1419] text-[15px] hover:underline cursor-pointer">
                  {userName}
                </span>
              </a>
              {isVerified && (
                <svg
                  viewBox="0 0 24 24"
                  aria-label="Verified account"
                  className="w-[18px] h-[18px] text-[#1d9bf0] fill-current"
                >
                  <g>
                    <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.918-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.337 2.25c-.416-.165-.866-.25-1.336-.25-2.21 0-3.918 1.792-3.918 4 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.52.828 2.85 2.043 3.52-.05.337-.08.685-.08 1.03 0 2.21 1.71 3.998 3.918 3.998.336 0 .666-.046.98-.13 1.144 1.14 2.69 1.84 4.39 1.84s3.246-.7 4.39-1.84c.314.084.644.13.98.13 2.21 0 3.918-1.792 3.918-4 0-.345-.028-.693-.08-1.03 1.215-.67 2.043-2 2.043-3.52zm-10.43 3.54l-3.26-3.26 1.41-1.41 1.85 1.85 4.54-4.54 1.41 1.41-5.95 5.95z" />
                  </g>
                </svg>
              )}
            </div>
            <a
              href={`https://twitter.com/${handle}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="text-[#536471] text-[15px] cursor-pointer hover:underline">
                @{handle}
              </span>
            </a>
          </div>
        </div>

        {/* Twitter/X Logo */}
        <div className="text-[#536471]">
          <a
            href={postUrl || `https://twitter.com/${handle}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 fill-current hover:fill-[#1DA1F2] transition-all ease-in-out duration-250  hover:scale-150 "
            >
              <g>
                <path d="M23.643 4.937c-.835.37-1.732.62-2.675.733.962-.576 1.7-1.49 2.048-2.578-.9.534-1.897.922-2.958 1.13-.85-.904-2.06-1.47-3.4-1.47-2.572 0-4.658 2.086-4.658 4.66 0 .364.042.718.12 1.06-3.873-.195-7.304-2.05-9.602-4.868-.4.69-.63 1.49-.63 2.342 0 1.616.823 3.043 2.072 3.878-.764-.025-1.482-.234-2.11-.583v.06c0 2.257 1.605 4.14 3.737 4.568-.392.106-.803.162-1.227.162-.3 0-.593-.028-.877-.082.593 1.85 2.313 3.198 4.352 3.234-1.595 1.25-3.604 1.995-5.786 1.995-.376 0-.747-.022-1.112-.065 2.062 1.323 4.51 2.093 7.14 2.093 8.57 0 13.255-7.098 13.255-13.254 0-.2-.005-.402-.014-.602.91-.658 1.7-1.477 2.323-2.41z"></path>
              </g>
            </svg>
          </a>
        </div>
      </div>

      {/* Tweet Body Text */}
      <div className="mt-3 pl-1 text-[#0f1419] text-[15px] line-clamp-9  font- leading-normal tracking-wide whitespace-pre-wrap">
        {content}
      </div>

      {/* Attached Media */}
      {tweetImage && (
        <div className="mt-3 rounded-2xl overflow-hidden border border-gray-200">
          <img
            src={tweetImage}
            alt="Project showcase"
            className="w-full h-auto object-cover hover:opacity-95 transition-opacity"
          />
        </div>
      )}
    </div>
  );
};

export default TweetCard;
