import type { Route } from "./+types/home";
import { Sample } from "./sample/sample";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sefufim" }
  ];
}

export default function Home() {
  return <Sample />;
}
