const app = document.querySelector("#app");

const patientFields = [
  { name: "fullName", label: "Nama lengkap", type: "text", required: true, autocomplete: "name", placeholder: "Nama sesuai identitas" },
  { name: "birthDate", label: "Tanggal lahir", type: "date", required: true, autocomplete: "bday" },
  { name: "gender", label: "Jenis kelamin", type: "select", required: true, options: ["Laki-laki", "Perempuan", "Tidak ingin menyebutkan"] },
  { name: "phone", label: "Nomor telepon", type: "tel", required: true, autocomplete: "tel", placeholder: "Contoh: 081234567890" },
  { name: "email", label: "Email", type: "email", autocomplete: "email", placeholder: "nama@email.com" },
  { name: "address", label: "Alamat", type: "textarea", required: true, autocomplete: "street-address", fullWidth: true, placeholder: "Alamat tempat tinggal" },
  { name: "bloodType", label: "Golongan darah", type: "select", options: ["A", "B", "AB", "O", "Belum diketahui"] },
  { name: "allergies", label: "Alergi", type: "textarea", fullWidth: true, placeholder: "Tuliskan alergi yang diketahui, atau isi ‘Tidak ada’" },
  { name: "complaint", label: "Keluhan utama", type: "textarea", required: true, fullWidth: true, placeholder: "Jelaskan keluhan secara singkat" }
];

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function makeField(field) {
  const wrapper = makeElement("div", `field${field.fullWidth ? " field--full" : ""}`);
  const id = `patient-${field.name}`;
  const label = makeElement("label", "field__label", field.label);
  label.htmlFor = id;
  wrapper.append(label);

  let control;
  if (field.type === "select") {
    control = document.createElement("select");
    const prompt = document.createElement("option");
    prompt.value = "";
    prompt.textContent = "Pilih salah satu";
    prompt.disabled = true;
    prompt.selected = true;
    control.append(prompt);
    field.options.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      control.append(option);
    });
  } else {
    control = document.createElement(field.type === "textarea" ? "textarea" : "input");
    if (field.type !== "textarea") control.type = field.type;
    if (field.placeholder) control.placeholder = field.placeholder;
    if (field.autocomplete) control.autocomplete = field.autocomplete;
    if (field.type === "textarea") control.rows = field.name === "address" ? 2 : 3;
  }

  control.id = id;
  control.name = field.name;
  control.required = Boolean(field.required);
  control.className = "field__control";
  wrapper.append(control);
  return wrapper;
}

function makeSection(title, fields) {
  const section = makeElement("section", "form-section");
  section.append(makeElement("h2", "form-section__title", title));
  const grid = makeElement("div", "form-grid");
  fields.forEach((field) => grid.append(makeField(field)));
  section.append(grid);
  return section;
}

const page = makeElement("main", "page-shell");
const header = makeElement("header", "page-header");
const brand = makeElement("div", "brand");
const brandMark = makeElement("span", "brand__mark", "+");
brandMark.setAttribute("aria-hidden", "true");
brand.append(brandMark, makeElement("span", "brand__name", "Klinik Sehat"));
header.append(brand);

const card = makeElement("article", "form-card");
const intro = makeElement("div", "form-intro");
intro.append(
  makeElement("p", "eyebrow", "PENDAFTARAN PASIEN"),
  makeElement("h1", "form-intro__title", "Formulir Data Pasien"),
  makeElement("p", "form-intro__copy", "Lengkapi informasi berikut untuk membantu proses pendaftaran.")
);
card.append(intro);

const form = document.createElement("form");
form.id = "patient-form";
form.noValidate = false;
form.append(
  makeSection("Informasi pribadi", patientFields.slice(0, 6)),
  makeSection("Informasi kesehatan", patientFields.slice(6))
);

const notice = makeElement("aside", "privacy-note");
notice.setAttribute("role", "note");
notice.append(
  makeElement("span", "privacy-note__icon", "i"),
  makeElement("p", "privacy-note__text", "Demo saja: data yang diisi hanya berada di halaman ini. Data tidak disimpan atau dikirim ke server.")
);
form.append(notice);

const actions = makeElement("div", "form-actions");
const resetButton = makeElement("button", "button button--secondary", "Kosongkan formulir");
resetButton.type = "reset";
const submitButton = makeElement("button", "button button--primary", "Simpan data");
submitButton.type = "submit";
actions.append(resetButton, submitButton);
form.append(actions);

const status = makeElement("p", "form-status");
status.id = "form-status";
status.setAttribute("role", "status");
status.setAttribute("aria-live", "polite");
status.setAttribute("aria-atomic", "true");
form.append(status);
card.append(form);

const footer = makeElement("footer", "page-footer", "Formulir pendaftaran pasien · Demo antarmuka");
page.append(header, card, footer);
app.append(page);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  status.textContent = "Data berhasil divalidasi. Dalam demo ini, data tidak disimpan atau dikirim.";
  status.classList.add("form-status--visible");
});

form.addEventListener("reset", () => {
  status.textContent = "";
  status.classList.remove("form-status--visible");
});
