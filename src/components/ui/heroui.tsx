"use client";

/**
 * HeroUI re-exports behind a client boundary.
 *
 * Server Components (pages) must not import "@heroui/react" directly:
 * the barrel calls React.createContext at module load, which does not exist
 * in the React Server Component runtime, so the build fails while collecting
 * page data ("createContext is not a function"). Importing through this
 * "use client" wrapper keeps the pages as Server Components and renders the
 * HeroUI parts as client components.
 */
export {
  Accordion,
  AccordionItem,
  Button,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Input,
  Select,
  SelectItem,
  Tab,
  Tabs,
} from "@heroui/react";
