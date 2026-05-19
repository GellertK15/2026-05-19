using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;

namespace Auto_kolcsonzes_cons
{
    class Kolcsonzes
    {
        public int KolcsonzesSzama { get; set; }
        public string Ugyfel { get; set; }
        public string Rendszam { get; set; }
        public string Automarka { get; set; }
        public string Automodell { get; set; }
        public int NapiDij { get; set; }
        public DateTime Mettol { get; set; }
        public DateTime Meddig { get; set; }

        public int IdotartamNapokban => (Meddig - Mettol).Days;
        public int FizetendoDij => NapiDij * IdotartamNapokban;
    }

    internal class Program
    {
        static void Main(string[] args)
        {
            List<Kolcsonzes> kolcsonzesek = File.ReadAllLines("kolcsonzesek.csv", Encoding.UTF8)
                .Skip(1)
                .Select(sor =>
                {
                    string[] adatok = sor.Replace("\"", "").Split(';');

                    return new Kolcsonzes
                    {
                        KolcsonzesSzama = int.Parse(adatok[0]),
                        Ugyfel = adatok[1],
                        Rendszam = adatok[2],
                        Automarka = adatok[3],
                        Automodell = adatok[4],
                        NapiDij = int.Parse(adatok[5]),
                        Mettol = DateTime.Parse(adatok[6]),
                        Meddig = DateTime.Parse(adatok[7])
                    };
                })
                .ToList();

            Console.WriteLine("1. feladat");
            Console.WriteLine($"Összes kölcsönzés száma: {kolcsonzesek.Count}");

            Console.WriteLine("\n2. feladat");
            Kolcsonzes legdragabb = kolcsonzesek
                .OrderByDescending(k => k.FizetendoDij)
                .First();

            Console.WriteLine($"Legdrágább kölcsönzés:");
            Console.WriteLine($"{legdragabb.Ugyfel} - {legdragabb.Automarka} {legdragabb.Automodell}");
            Console.WriteLine($"Díj: {legdragabb.FizetendoDij} Ft");

            Console.WriteLine("\n3. feladat");
            var legnepszerubbMarka = kolcsonzesek
                .GroupBy(k => k.Automarka)
                .OrderByDescending(g => g.Count())
                .First();

            Console.WriteLine($"Legnépszerűbb autómárka: {legnepszerubbMarka.Key}, {legnepszerubbMarka.Count()} kölcsönzés");

            Console.WriteLine("\n4. feladat");
            var legtobbAutotKolcsonzo = kolcsonzesek
                .GroupBy(k => k.Ugyfel)
                .OrderByDescending(g => g.Count())
                .First();

            Console.WriteLine($"Legtöbb autót kölcsönző ügyfél: {legtobbAutotKolcsonzo.Key}");
            Console.WriteLine($"Kölcsönzéseinek száma: {legtobbAutotKolcsonzo.Count()}");

            Console.WriteLine("\n5. feladat");
            double atlagIdotartam = kolcsonzesek.Average(k => k.IdotartamNapokban);
            Console.WriteLine($"Átlagos kölcsönzési idő: {atlagIdotartam:F2} nap");

            Console.WriteLine("\n6. feladat");
            int osszesDij = kolcsonzesek.Sum(k => k.FizetendoDij);
            Console.WriteLine($"Összesített díj: {osszesDij} Ft");

            Console.WriteLine("\n7. feladat");
            int decemberiKolcsonzesek = kolcsonzesek.Count(k =>
                k.Mettol.Year == 2025 && k.Mettol.Month == 12);

            Console.WriteLine($"2025. decemberi kölcsönzések száma: {decemberiKolcsonzesek}");

            Console.WriteLine("\n8. feladat");
            Console.Write("Adj meg egy ügyfélnevet: ");
            string bekertUgyfel = Console.ReadLine();

            var ugyfelKolcsonzesei = kolcsonzesek
                .Where(k => k.Ugyfel.Equals(bekertUgyfel, StringComparison.OrdinalIgnoreCase))
                .ToList();

            if (ugyfelKolcsonzesei.Count == 0)
            {
                Console.WriteLine("Nincs ilyen ügyfél.");
            }
            else
            {
                foreach (var k in ugyfelKolcsonzesei)
                {
                    Console.WriteLine($"{k.Automarka} {k.Automodell} - {k.IdotartamNapokban} nap - {k.FizetendoDij} Ft");
                }

                Console.WriteLine("\n9. feladat");

                string fajlnev = bekertUgyfel
                    .ToLower()
                    .Replace(" ", "_")
                    .Replace("á", "a")
                    .Replace("é", "e")
                    .Replace("í", "i")
                    .Replace("ó", "o")
                    .Replace("ö", "o")
                    .Replace("ő", "o")
                    .Replace("ú", "u")
                    .Replace("ü", "u")
                    .Replace("ű", "u") + "_kolcsonzesei.csv";

                List<string> sorok = new List<string>();
                sorok.Add("\"kolcsonzes_szama\";\"ugyfel\";\"rendszam\";\"automarka\";\"automodell\";\"napi_dij\";\"mettol\";\"meddig\"");

                foreach (var k in ugyfelKolcsonzesei)
                {
                    sorok.Add($"\"{k.KolcsonzesSzama}\";\"{k.Ugyfel}\";\"{k.Rendszam}\";\"{k.Automarka}\";\"{k.Automodell}\";\"{k.NapiDij}\";\"{k.Mettol:yyyy-MM-dd}\";\"{k.Meddig:yyyy-MM-dd}\"");
                }

                File.WriteAllLines(fajlnev, sorok, Encoding.UTF8);
                Console.WriteLine($"Az adatok mentve: {fajlnev}");

            }
        }
    }
}