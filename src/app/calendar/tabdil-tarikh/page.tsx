import { permanentRedirect } from "next/navigation";

export default function DateConverterRedirect() {
  permanentRedirect("/calendar#date-converter");
}