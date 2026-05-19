using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Windows.Forms;

namespace Atokolcsonzes_GUI
{
    public partial class Form1 : Form
    {
        List<Kolcsonzes> kolcsonzesek = new List<Kolcsonzes>();
        string fajlnev = "kolcsonzesek.csv";

        public Form1()
        {
            InitializeComponent();
        }

        private void Form1_Load(object sender, EventArgs e)
        {
            label1.Text = "Ügyfél neve";
            label2.Text = "Rendszám";
            label3.Text = "Autó márkája";
            label4.Text = "Autó modellje";
            label5.Text = "Napi díj";
            label6.Text = "Kezdő dátum";
            label7.Text = "Vég dátum";

            button1.Click += button1_Click;
            textBox8.TextChanged += textBox8_TextChanged;

            kölcsönzésekSzámaToolStripMenuItem.Click += kölcsönzésekSzámaToolStripMenuItem_Click;
            legdrágábbKölcsönzésToolStripMenuItem.Click += legdrágábbKölcsönzésToolStripMenuItem_Click;
            legnépszerűbbAutóMárkaToolStripMenuItem.Click += legnépszerűbbAutóMárkaToolStripMenuItem_Click;
            legtöbbAutótKölcsönzőÜgyfélToolStripMenuItem.Click += legtöbbAutótKölcsönzőÜgyfélToolStripMenuItem_Click;
            kilépésToolStripMenuItem.Click += kilépésToolStripMenuItem_Click;

            Beolvasas();
            TablaFrissites(kolcsonzesek);
            StatisztikaFrissites();
        }

        void Beolvasas()
        {
            kolcsonzesek.Clear();

            if (!File.Exists(fajlnev))
            {
                File.WriteAllText(fajlnev,
                    "\"kolcsonzes_szama\";\"ugyfel\";\"rendszam\";\"automarka\";\"automodell\";\"napi_dij\";\"mettol\";\"meddig\"" + Environment.NewLine,
                    Encoding.UTF8);
                return;
            }

            foreach (string sor in File.ReadAllLines(fajlnev, Encoding.UTF8).Skip(1))
            {
                if (string.IsNullOrWhiteSpace(sor)) continue;

                string[] a = sor.Replace("\"", "").Split(';');

                kolcsonzesek.Add(new Kolcsonzes
                {
                    KolcsonzesSzama = int.Parse(a[0]),
                    Ugyfel = a[1],
                    Rendszam = a[2],
                    Automarka = a[3],
                    Automodell = a[4],
                    NapiDij = int.Parse(a[5]),
                    Mettol = DateTime.Parse(a[6]),
                    Meddig = DateTime.Parse(a[7])
                });
            }
        }

        void TablaFrissites(List<Kolcsonzes> lista)
        {
            dataGridView1.DataSource = null;
            dataGridView1.DataSource = lista;
        }

        void StatisztikaFrissites()
        {
            if (kolcsonzesek.Count == 0)
            {
                label8.Text = "Átlagos kölcsönzési idő: 0 nap";
                label9.Text = "Összes bevétel: 0 Ft";
                label10.Text = "2025. decemberi kölcsönzések száma: 0";
                return;
            }

            label8.Text = "Átlagos kölcsönzési idő: " +
                kolcsonzesek.Average(k => k.IdotartamNapokban).ToString("F2") + " nap";

            label9.Text = "Összes bevétel: " +
                kolcsonzesek.Sum(k => k.FizetendoDij) + " Ft";

            label10.Text = "2025. decemberi kölcsönzések száma: " +
                kolcsonzesek.Count(k => k.Mettol.Year == 2025 && k.Mettol.Month == 12);
        }

        private void button1_Click(object sender, EventArgs e)
        {
            int ujSzam = kolcsonzesek.Count == 0 ? 1 : kolcsonzesek.Max(k => k.KolcsonzesSzama) + 1;

            Kolcsonzes uj = new Kolcsonzes
            {
                KolcsonzesSzama = ujSzam,
                Ugyfel = textBox1.Text,
                Rendszam = textBox2.Text,
                Automarka = textBox3.Text,
                Automodell = textBox4.Text,
                NapiDij = int.Parse(textBox5.Text),
                Mettol = DateTime.Parse(textBox6.Text),
                Meddig = DateTime.Parse(textBox7.Text)
            };

            kolcsonzesek.Add(uj);

            string ujSor =
                $"\"{uj.KolcsonzesSzama}\";\"{uj.Ugyfel}\";\"{uj.Rendszam}\";\"{uj.Automarka}\";\"{uj.Automodell}\";\"{uj.NapiDij}\";\"{uj.Mettol:yyyy-MM-dd}\";\"{uj.Meddig:yyyy-MM-dd}\"";

            File.AppendAllText(fajlnev, ujSor + Environment.NewLine, Encoding.UTF8);

            TablaFrissites(kolcsonzesek);
            StatisztikaFrissites();

            MessageBox.Show("Új kölcsönzés hozzáadva!");
        }

        private void textBox8_TextChanged(object sender, EventArgs e)
        {
            string keresett = textBox8.Text.ToLower();

            var szurt = kolcsonzesek
                .Where(k => k.Ugyfel.ToLower().Contains(keresett))
                .ToList();

            TablaFrissites(szurt);
        }

        private void kölcsönzésekSzámaToolStripMenuItem_Click(object sender, EventArgs e)
        {
            MessageBox.Show("Kölcsönzések száma: " + kolcsonzesek.Count);
        }

        private void legdrágábbKölcsönzésToolStripMenuItem_Click(object sender, EventArgs e)
        {
            var k = kolcsonzesek.OrderByDescending(x => x.FizetendoDij).First();

            MessageBox.Show(
                $"Ügyfél: {k.Ugyfel}\nAutó: {k.Automarka} {k.Automodell}\nFizetendő díj: {k.FizetendoDij} Ft");
        }

        private void legnépszerűbbAutóMárkaToolStripMenuItem_Click(object sender, EventArgs e)
        {
            var marka = kolcsonzesek
                .GroupBy(k => k.Automarka)
                .OrderByDescending(g => g.Count())
                .First();

            MessageBox.Show($"Legnépszerűbb márka: {marka.Key}\nKölcsönzések száma: {marka.Count()}");
        }

        private void legtöbbAutótKölcsönzőÜgyfélToolStripMenuItem_Click(object sender, EventArgs e)
        {
            var ugyfel = kolcsonzesek
                .GroupBy(k => k.Ugyfel)
                .OrderByDescending(g => g.Count())
                .First();

            MessageBox.Show($"Ügyfél: {ugyfel.Key}\nKölcsönzések száma: {ugyfel.Count()}");
        }

        private void kilépésToolStripMenuItem_Click(object sender, EventArgs e)
        {
            Close();
        }
    }

    public class Kolcsonzes
    {
        public int KolcsonzesSzama { get; set; }
        public string Ugyfel { get; set; }
        public string Rendszam { get; set; }
        public string Automarka { get; set; }
        public string Automodell { get; set; }
        public int NapiDij { get; set; }
        public DateTime Mettol { get; set; }
        public DateTime Meddig { get; set; }

        public int IdotartamNapokban
        {
            get { return (Meddig - Mettol).Days; }
        }

        public int FizetendoDij
        {
            get { return NapiDij * IdotartamNapokban; }
        }
    }
}