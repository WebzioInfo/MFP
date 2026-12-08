import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaTwitter,
  FaFacebook
} from "react-icons/fa";

const providerIcons = {
  instagram: <FaInstagram className="text-pink-500 text-xl" />,
  linkedin: <FaLinkedin className="text-blue-600 text-xl" />,
  youtube: <FaYoutube className="text-red-600 text-xl" />,
  twitter: <FaTwitter className="text-sky-500 text-xl" />,
  meta: <FaFacebook className="text-sky-500 text-xl" />,
};

export default function PlatformSidebar({
  targets,
  loading = false,
  selectedTargets,
  activeTarget,
  onSelect,
}) {

  return (
    <div className="bg-white border-b lg:border-b-0 lg:border-r border-gray-200 flex w-full lg:w-[220px] shrink-0 flex-row lg:flex-col overflow-x-auto lg:overflow-y-auto">

      {loading && targets.length === 0 ? (
        <div className="flex items-center justify-center w-full py-6 lg:py-8 overflow-hidden">
          <div className="w-6 h-6 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
        </div>
      ) : (
        targets.map((target) => {

        const active = activeTarget?.id === target.id;
        const accountName = target.display_name || target.account_name || "Connected account";
        const showTargetName = false;

        return (
          <button
            key={target.id}
            onClick={() => onSelect(target)}
            className={`group flex items-center gap-3 lg:gap-4 px-3 lg:px-4 py-3 lg:py-4 transition min-w-max lg:min-w-0
            ${active ? "bg-gray-100" : "hover:bg-gray-50"}`}
          >

         
            <div className="w-8 h-6 flex items-center justify-center">
              {providerIcons[target.provider]}
            </div>

           
            <div className="text-left">

              <div className="text-sm font-semibold capitalize">
                {target.provider}
              </div>

              <div className="text-xs text-gray-500">
                {accountName}
              </div>
              {showTargetName && (
                <div className="text-[11px] text-gray-400">
                  {target.display_name}
                </div>
              )}

            </div>

          </button>
        );
      })
      )}
    </div>
  );
}
