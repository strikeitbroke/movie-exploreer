interface Prop {
  title: string;
  description: string;
}
function Card({ title, description }: Prop) {
  return (
    <>
      <a
        href="#"
        className="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
      >
        <h5 className="line-clamp-1 mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {title}
        </h5>
        <p className="line-clamp-3 font-normal text-gray-700 dark:text-gray-400">
          {description}
        </p>
      </a>
    </>
  );
}

export default Card;
