export default function Message({
  sender,
  text,
  sources,
}) {
  return (
    <div
      className={`mb-4 flex ${
        sender === "user"
          ? "justify-end"
          : "justify-start"
      }`}
    >
      <div
        className={`max-w-[75%] p-4 rounded-2xl ${
          sender === "user"
            ? "bg-[#273A7A]"
            : "bg-[#111C44]"
        }`}
      >
        <div>{text}</div>

        {sender === "bot" &&
          sources &&
          sources.length > 0 && (
            <div className="mt-4 border-t border-gray-700 pt-3">

              <div className="text-sm text-gray-400 mb-2">
                Sources
              </div>

              {sources.map((src, idx) => (
                <div
                  key={idx}
                  className="text-xs text-blue-300"
                >
                  📄 {src}
                </div>
              ))}

            </div>
          )}

      </div>
    </div>
  );
}