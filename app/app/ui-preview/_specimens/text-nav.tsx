import { SchoolIcon } from "@/components/icons/material-symbols"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { LinkList, List, ListItem } from "@/components/ui/list"
import { Separator } from "@/components/ui/separator"
import { TextLink } from "@/components/ui/text-link"
import { Specimen, SpecimenGroup } from "./specimen"

// Figma Breadcrumb 4113:7365, Link 4310:11110, List 6221:32560, Link List 6250:38274, Separator 6207:32535.
// The Link List labels are the ones in the Figma variants (the dark one spells two of them differently), so widths match.
const LINK_LIST_LIGHT = ["Grafika 3D", "Web designer UI/UX", "Grafika DTP", "Grafik reklamy", "Kursy krótkie"].map((label) => ({ label, href: "#link-list" }))
const LINK_LIST_DARK = ["Grafika 3D", "Web designer Ux/Ui", "Grafika DTP", "Grafika reklamy", "Kursy krótkie"].map((label) => ({ label, href: "#link-list" }))
const ITEM = "Uczysz się w małych grupach, z projektantami, którzy pracują w zawodzie."

export function TextNavSpecimens() {
  return (
    <div className="flex flex-col gap-8">
      <SpecimenGroup title="Breadcrumb">
        <Specimen id="breadcrumb/default" label="4 poziomy">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">Strona główna</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">Link 01</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">Linki 02</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Link 03</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Specimen>
        <Specimen id="breadcrumb/narrow" label="zawijanie przy 280 px" className="w-[280px] max-w-full">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">Strona główna</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">Kursy krótkie</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Blender 3D od podstaw — modelowanie i rendering</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="TextLink · primary · secondary · tertiary (ze strzałką)">
        <Specimen id="link/primary" label="primary">
          <TextLink href="#link" arrow>
            Link
          </TextLink>
        </Specimen>
        <Specimen id="link/primary/disabled" label="primary · disabled">
          <TextLink href="#link" arrow aria-disabled="true">
            Link
          </TextLink>
        </Specimen>
        <Specimen id="link/secondary/disabled" label="secondary · disabled">
          <TextLink href="#link" variant="secondary" arrow aria-disabled="true">
            Link
          </TextLink>
        </Specimen>
        <Specimen id="link/tertiary/disabled" label="tertiary · disabled">
          <TextLink href="#link" variant="tertiary" arrow aria-disabled="true">
            Link
          </TextLink>
        </Specimen>
        <Specimen id="link/secondary" label="secondary">
          <TextLink href="#link" variant="secondary" arrow>
            Link
          </TextLink>
        </Specimen>
        <Specimen id="link/tertiary" label="tertiary">
          <TextLink href="#link" variant="tertiary" arrow>
            Link
          </TextLink>
        </Specimen>
        <Specimen id="link/icon" label="z ikoną na początku">
          <TextLink href="#link" icon={SchoolIcon}>
            Dyplom PL/EN
          </TextLink>
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="TextLink · secondary na ciemnym tle" surface="dark">
        <Specimen id="link/secondary/dark" label="secondary · dark">
          <TextLink href="#link" variant="secondary" surface="dark" arrow>
            Link
          </TextLink>
        </Specimen>
        <Specimen id="link/secondary/dark/disabled" label="secondary · dark · disabled">
          <TextLink href="#link" variant="secondary" surface="dark" arrow aria-disabled="true">
            Link
          </TextLink>
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="LinkList · light · title i pięć linków (Figma Link List, surface=light)">
        <Specimen id="link-list/light" label="surface=light">
          <LinkList title="Kursy" links={LINK_LIST_LIGHT} />
        </Specimen>
        <Specimen id="link-list/untitled" label="bez tytułu (show-title off)">
          <LinkList links={LINK_LIST_LIGHT.slice(0, 2)} />
        </Specimen>
        <Specimen id="link-list/heading" label="titleAs=h2">
          <LinkList title="Rekrutacja" titleAs="h2" links={LINK_LIST_LIGHT.slice(0, 2)} />
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="LinkList · dark · linki secondary na ciemnym tle (Figma Link List, surface=dark)" surface="dark">
        <Specimen id="link-list/dark" label="surface=dark">
          <LinkList title="Kursy" surface="dark" links={LINK_LIST_DARK} />
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="List · dot · check · z separatorami · poziomo">
        {(["dot", "check"] as const).map((marker) => (
          <Specimen key={marker} id={`list/${marker}`} label={marker} className="w-[616px] max-w-full">
            <List marker={marker}>
              {Array.from({ length: 6 }, (_, index) => (
                <ListItem key={index}>{ITEM}</ListItem>
              ))}
            </List>
          </Specimen>
        ))}
        <Specimen id="list/dividers" label="z separatorami" className="w-[616px] max-w-full">
          <List marker="check" dividers>
            <ListItem>Pierwszy punkt</ListItem>
            <ListItem>Drugi punkt</ListItem>
            <ListItem>Trzeci punkt, który jest dłuższy i zawija się w wąskiej kolumnie na telefonie</ListItem>
          </List>
        </Specimen>
        <Specimen id="list/horizontal-dot" label="poziomo · dot · z separatorem (Figma 6224:32478)" className="w-[523px] max-w-full">
          <List direction="horizontal" dividers>
            {Array.from({ length: 6 }, (_, index) => (
              <ListItem key={index}>Element</ListItem>
            ))}
          </List>
        </Specimen>
        <Specimen id="list/horizontal-check" label="poziomo · check (Figma 6224:32509)" className="w-[523px] max-w-full">
          <List direction="horizontal" marker="check">
            {Array.from({ length: 6 }, (_, index) => (
              <ListItem key={index}>Element</ListItem>
            ))}
          </List>
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="Separator">
        <Specimen id="separator/horizontal" label="horizontal" className="w-[320px] max-w-full">
          <Separator />
        </Specimen>
        <Specimen id="separator/vertical" label="vertical" className="h-12">
          <Separator orientation="vertical" />
        </Specimen>
      </SpecimenGroup>
    </div>
  )
}
