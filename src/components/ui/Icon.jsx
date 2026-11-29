import {
  SealCheck, UsersThree, Flag, HardHat, Cube, Scales, HandHeart, Stamp, Buildings, MapPinArea,
  HouseLine, TreeEvergreen, CompassTool, FlagBanner, Footprints, Scroll, Blueprint, GridFour,
  FileText, FolderSimple, Ruler, BellRinging, CalendarCheck, Receipt, PencilSimple, MapPin, FilePdf, ClipboardText,
  MapTrifold, GpsFix, Compass, Columns, Calculator, Kanban, Truck, HandCoins, Files, Toolbox, Factory, Confetti, Grains, GasPump, Cow, Egg,
} from '@phosphor-icons/react';

// Named lookup so data.js can reference icons by string without importing the whole set.
const ICONS = {
  SealCheck, UsersThree, Flag, HardHat, Cube, Scales, HandHeart, Stamp, Buildings, MapPinArea,
  HouseLine, TreeEvergreen, CompassTool, FlagBanner, Footprints, Scroll, Blueprint, GridFour,
  FileText, FolderSimple, Ruler, BellRinging, CalendarCheck, Receipt, PencilSimple, MapPin, FilePdf, ClipboardText,
  MapTrifold, GpsFix, Compass, Columns, Calculator, Kanban, Truck, HandCoins, Files, Toolbox, Factory, Confetti, Grains, GasPump, Cow, Egg,
};

export default function Icon({ name, ...props }) {
  const C = ICONS[name];
  return C ? <C aria-hidden="true" {...props} /> : null;
}
