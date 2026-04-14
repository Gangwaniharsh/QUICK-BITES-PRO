import { categories } from "../data";
export function Menu() {
  return (
    <div>
      <h1 className="text-center font-bold m-3 text-2xl">CATEGORIES</h1>
      <div className="flex flex-row gap-4 items-center p-2 w-full overflow-x-auto shrink-0">
        {categories.map((category) => (
          <button>
            <img src={category.image} className="h-10 w-10 rounded-4xl"></img>
            <h2 className="font-semibold font-serif text-sm">
              {category.name}
            </h2>
          </button>
        ))}
      </div>
    </div>
  );
}
