
import { getStoreById } from "@/lib/query/getstore";
import { auth } from "@/lib/auth";
import DeleteStoreButton from "./components/DeleteStore";
import ShareStore from "./components/ShareStore";
import { findUserById } from "@/lib/findUser";
import LoveStore from "./components/LoveStore";
import { MobileImageSlider } from "./components/MobileNav";
import { DesktopImageGrid } from "./components/Desktopgrid";
import OwnerButton from "./components/OwerButton";
import Heading from "../../components/heading";
import ReportDialog from "../../components/report";
import ChatPartnerButton from "../../components/ChatPartner";
import prisma from "@/lib/prisma";
import LocationMap from "./components/MapShower";
import Editbutton from "./components/Editbutton";
import StoreDescription from "./components/storedesc";
import PeopleDesc from "./components/peopleDesc";

import Link from "next/link";
import {
  MapPin,
  Ruler,
  Building2,
  CalendarDays,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Car,
  Droplets,
  Wifi,
  ChartNoAxesCombined,
  MessageCircle,
  IndianRupee,
} from "lucide-react";
import NearbyProperties from "./components/Nearbypro";
import PropertyFAQ from "./components/Propertyfaq";
import PropertyEnquiryBanner from "./components/Propertycta";
import Footer from "./components/Footer";
import ChatButton from "../../components/requestvist";


interface StorePageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: StorePageProps) {
  const { id } = await params;
  const store = await getStoreById(id);

  return {
    title: store
      ? `${store.title} in ${store.city} | Nisrent`
      : "Store Details | Nisrent",
    description: store?.desc?.slice(0, 160),
  };
}

export default async function StorePage({ params }: StorePageProps) {
  const { id } = await params;

  const store = await getStoreById(id);

  if (!store) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-5">
        <div className="text-center">
          <Building2 className="mx-auto mb-4 h-12 w-12 text-gray-300" />
          <h2 className="text-xl font-semibold">Property not found</h2>
          <p className="mt-2 text-sm text-gray-500">
            This property may have been removed or is no longer available.
          </p>
        </div>
      </div>
    );
  }

  const session = await auth();
  const currentUserId = session?.user?.id;
  const isOwner = currentUserId === store.ownerId;

  let initialLiked = false;

  if (currentUserId) {
    const like = await prisma.storeLike.findUnique({
      where: {
        userId_storeId: {
          userId: currentUserId,
          storeId: id,
        },
      },
    });

    initialLiked = !!like;
  }

  const ownerDetail = await findUserById(store.ownerId);

  const allImages = [
    store.bannerImageUrl,
    ...(store.images?.map((img) => img.url) || []),
  ].filter(Boolean);

  const formattedPrice = Number(store.priceInr ?? 0).toLocaleString("en-IN");

  return (
    
    <main className="mx-auto   w-full  px-1 md:px-4  pt-4 sm:px-6  lg:px-8">

      {/* TOP NAVIGATION / BREADCRUMB */}
      <div className="mb-5 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-medium text-gray-500 transition hover:text-gray-950 dark:hover:text-white"
        >
          Nisrent <span className="mx-1">/</span> Commercial spaces
        </Link>

        <Link
          href={`/storealso/audience/${id}`}
          className="hidden items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-medium transition hover:bg-gray-50 dark:border-white/10 dark:hover:bg-white/5 md:flex"
        >
          <ChartNoAxesCombined size={16} />
          Location analytics
          <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* PROPERTY TITLE */}
      <section className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-950 dark:text-white sm:text-3xl">
            {store.title}
          </h1>

          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
            <MapPin size={15} />
            <span>{store.city}, {store.state}</span>
            <span className="text-gray-300">·</span>
            <span>{store.storeSize}</span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ShareStore />

          <LoveStore
            storeId={id}
            initialLiked={initialLiked}
          />

          {isOwner && (
            <>
              <DeleteStoreButton storeId={store.id} />
          
            </>
          )}
          {!isOwner && (

          <div className="hidden sm:block">
            <ReportDialog />
          </div>
          )}

        </div>
      </section>

      {/* IMAGE GALLERY */}
      <section className="mb-9 overflow-hidden rounded-2xl sm:rounded-3xl">
        <div className="md:hidden">
          <MobileImageSlider images={allImages} />
        </div>

        <div className="hidden md:block">
          <DesktopImageGrid
            banner={store.bannerImageUrl || ""}
            images={store.images?.map((img) => img.url) || []}
          />
        </div>
      </section>

      {/* PROPERTY CONTENT */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-3 lg:gap-12">

        {/* LEFT CONTENT */}
        <div className="min-w-0 space-y-9 lg:col-span-2">

          {/* PROPERTY INTRO */}
          <section className="border-b border-gray-200 pb-7 dark:border-white/10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Heading
                  title={`${store.storeSize?.replace(/store/i, "size")} in ${store.city}`}
                  className="mb-2"
                />

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Commercial property available for rent
                </p>
              </div>

              <div className="hidden shrink-0 rounded-xl bg-gray-50 p-3 dark:bg-white/[0.04] sm:block">
                <Building2 className="h-6 w-6 text-gray-700 dark:text-gray-300" />
              </div>
            </div>
          </section>

          {/* PROPERTY HIGHLIGHTS */}
          <section className="space-y-5">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">
                Property overview
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Important details about this commercial space.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 p-4 dark:border-white/10">
                <Ruler className="mb-3 h-5 w-5 text-gray-500" />
                <p className="text-xs text-gray-500">Property area</p>
                <p className="mt-1 font-semibold">
                  {store.storeArea ? `${store.storeArea} sq. ft.` : "Not specified"}
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 p-4 dark:border-white/10">
                <Building2 className="mb-3 h-5 w-5 text-gray-500" />
                <p className="text-xs text-gray-500">Property type</p>
                <p className="mt-1 font-semibold">
            
  <>
    
    <span>{store.storeSize}</span>
  </>

                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 p-4 dark:border-white/10">
                <CalendarDays className="mb-3 h-5 w-5 text-gray-500" />
                <p className="text-xs text-gray-500">Listed on</p>
                <p className="mt-1 font-semibold">
                  {new Date(store.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </section>

          {/* OWNER INFORMATION */}
          <section className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-7 dark:border-white/10 sm:flex-row sm:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Listed by
              </p>

              <OwnerButton
                image={ownerDetail?.image || "/avatar.avif"}
                name={ownerDetail?.name || "Property owner"}
                createAt={String(store.createdAt)}
              />
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-green-600" />
              <span className="text-xs text-gray-500">
                Contact the owner for property details
              </span>
            </div>
          </section>

          {/* DESCRIPTION */}
          <section>
            <StoreDescription description={store.desc} />
          </section>

          {/* AUDIENCE / IDEAL BUSINESS */}
          {store.peopleDesc && (
            <section>
              <div className="mb-4">
                <h2 className="text-xl font-semibold tracking-tight">
                  Potential audience
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Understand the type of customers this location may attract.
                </p>
              </div>

              <PeopleDesc peopleDesc={store.peopleDesc} />
            </section>
          )}

          {/* LOCATION */}
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">
                Where you will be
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
                <MapPin size={14} />
                {store.city}, {store.state}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10">
              <LocationMap
                lat={store.latitude}
                lng={store.longitude}
                city={store.city}
                state={store.state}
              />
            </div>
          </section>

          {/* LOCATION ANALYTICS */}
          <section className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5 dark:border-violet-400/20 dark:bg-violet-400/[0.05] sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                  <ChartNoAxesCombined size={22} />
                </div>

                <div>
                  <h2 className="font-semibold">
                    Explore location analytics
                  </h2>
                  <p className="mt-1 max-w-md text-sm leading-6 text-gray-600 dark:text-gray-400">
                    Discover nearby businesses, potential audiences and
                    location insights before choosing your commercial space.
                  </p>
                </div>
              </div>

              <Link
                href={`/storealso/audience/${id}`}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Explore insights
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </section>

            <NearbyProperties
    store={{
      id: store.id,
      storeSize: store.storeSize,
      city: store.city,
      state: store.state,
      latitude: store.latitude,
      longitude: store.longitude,
    }}
  />

  <PropertyFAQ />
 

        </div>

        {/* RIGHT STICKY RENTAL CARD */}
       <aside className="hidden self-stretch lg:col-span-1 lg:block">
  <div className="sticky top-24">
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_8px_35px_-20px_rgba(0,0,0,0.2)] dark:border-white/10 dark:bg-[#111116]">

      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Monthly rental
        </p>

        <div className="mt-2 flex items-baseline gap-1">
          <IndianRupee size={25} className="font-semibold" />
          <span className="text-3xl font-bold tracking-tight">
            {formattedPrice}
          </span>
          <span className="text-sm text-gray-500">/ month</span>
        </div>

        <p className="mt-2 text-xs text-gray-500">
          Final terms can be discussed with the property owner.
        </p>

        <div className="my-6 h-px bg-gray-100 dark:bg-white/10" />

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Building2 size={18} className="text-gray-500" />
            <div>
              <p className="text-sm font-medium">Commercial property</p>
              <p className="text-xs text-gray-500">{store.storeSize}</p>
            </div>
          </div>

        

          <div className="flex items-center gap-3">
            <MapPin size={18} className="text-gray-500" />
            <div>
              <p className="text-sm font-medium">{store.city}</p>
              <p className="text-xs text-gray-500">{store.state}</p>
            </div>
          </div>
        </div>

        <div className="my-6 h-px bg-gray-100 dark:bg-white/10" />

        {isOwner ? (
          <Editbutton id={store.id} />
        ) : (
          <div className="gap-2 flex flex-col">
      
         <ChatButton storeId={store.id}/>
            <ChatPartnerButton storeId={store.id} /> 
     
    
          </div>
         
        )}

        

        <p className="mt-4 text-center text-xs leading-5 text-gray-400">
          Connect with the owner to discuss availability and rental terms.
        </p>
      </div>

      <div className="border-t border-gray-100 bg-gray-50 px-6 py-4 dark:border-white/10 dark:bg-white/[0.025]">
        <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
          <ShieldCheck size={15} />
          Connect directly with the property owner
        </div>
      </div>

    </div>
  </div>
</aside>


      </div>

      {/* MOBILE STICKY CONTACT BAR */}
      <div className="fixed bottom-10  py-5 left-0 right-0 z-40 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-[#09090b]/95 lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

          <div className="min-w-0">
           
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold tracking-tight">
                ₹{formattedPrice}
              </span>
              <span className="text-xs text-gray-500">/ month</span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {isOwner ? (
              <Editbutton id={store.id} />
            ) : (
              <div className="gap-2 flex ">
      
         <ChatButton storeId={store.id}/>
            <ChatPartnerButton storeId={store.id} /> 
     
    
          </div>
            )}
          </div>
        </div>
      </div>
      <div className="mt-5">
       <PropertyEnquiryBanner
  city={store.city}
  storeSize={store.storeSize}
/>
</div>


    </main>
  
    
  );
}
