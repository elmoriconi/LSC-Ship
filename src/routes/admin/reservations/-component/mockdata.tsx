
import type { CabinReservations } from '../$CruiseIdForReservations'

export const mockCabinReservations: CabinReservations = {
  name_cruise: "Mediterraneo 2025",
  cruise_id: "cruise1",
  tot_cabins: 10,
  booked_cabins: 6,
  available_cabins: 4,
  name_ship: "Costa Serenità",
  ship_id: "ship1",
  cabins: [
    {
      id: "cabin1",
      num: "101",
      available: false,
      type_cabin: "singola",
    },
    {
      id: "cabin2",
      num: "102",
      available: true,
      type_cabin: "doppia",
    },
    {
      id: "cabin3",
      num: "103",
      available: false,
      type_cabin: "famigliare",
    },
    {
      id: "cabin4",
      num: "104",
      available: true,
      type_cabin: "doppia",
    },
    {
      id: "cabin5",
      num: "105",
      available: true,
      type_cabin: "singola",
    },
    {
      id: "cabin6",
      num: "106",
      available: false,
      type_cabin: "doppia",
    },
    {
      id: "cabin7",
      num: "107",
      available: true,
      type_cabin: "famigliare",
    },
    {
      id: "cabin8",
      num: "108",
      available: false,
      type_cabin: "doppia",
    },
    {
      id: "cabin9",
      num: "109",
      available: true,
      type_cabin: "singola",
    },
    {
      id: "cabin10",
      num: "110",
      available: false,
      type_cabin: "famigliare",
    },
  ],
}
