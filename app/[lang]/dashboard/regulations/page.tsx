
import FormsTable from "@/components/reusable-table";
import { Suspense } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { formsColumns } from "./components/regulations-column";
import { CreateNewForm } from "./components/forms";
import { getForms } from "@/database/forms";

const page = async (props: {
  searchParams: Promise<{ fullName?: string }>;
  params: Promise<{ lang: string }>;
}) => {
  const { lang } = await props.params;
  const searchParams = await props.searchParams;
  const users = await getForms({});

  return (
    <main className="phone-only:px-4">
      <div className="flex md:justify-between justify-start flex-col md:flex-row md:items-center md:mx-2 my-2">
        <Breadcrumb className="my-2" dir="rtl">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href={`/${lang}`}>الرئيسية</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href={`/${lang}/dashboard`}>
                  لوحة التحكم
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>
              <BreadcrumbPage>
                ادارة اللوائح والنماذج
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <CreateNewForm />
      </div>

      <div className="my-4 md:container">
        <Suspense fallback={"جاري التحميل"}>
          <FormsTable
            searchPlaceholder="البحث بالاسم"
            data={users}
            columns={formsColumns}
            searchQuery="fullName"
          />
        </Suspense>
      </div>
    </main>
  );
};

export default page;
