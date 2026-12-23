import { redirect } from "next/navigation";
import { CATEGORY_LIST } from "@/app/lib/dummy-data";

/**
 * The design has no standalone categories index — the navbar "Categories"
 * entry lands on the first category view.
 */
export default function CategoriesIndexPage() {
  redirect(`/categories/${CATEGORY_LIST[0].slug}`);
}