"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import * as FlagIcons from "country-flag-icons/react/3x2";
import { publicAsset } from "../../lib/public-asset";
import { countries, type Country } from "./countries";
import styles from "./LeadForm.module.css";

type FieldName = "fullName" | "city" | "phone" | "email" | "company" | "productId" | "task";

export type LeadFormProps = {
  title: string;
  productId: string;
  productLabel: string;
  submitLabel?: string;
  action?: string;
  disabledFields?: FieldName[];
};

type TextFieldProps = {
  name: Exclude<FieldName, "productId">;
  label: string;
  error: string;
  invalid: boolean;
  disabled: boolean;
  required?: boolean;
  type?: "text" | "tel" | "email";
  autoComplete?: string;
  inputMode?: "tel";
  phonePrefix?: boolean;
  multiline?: boolean;
  onCountryChange?: () => void;
  idPrefix?: string;
};

const assetPath = publicAsset("/icons/lead-form/");

const productOptions = [
  { id: "2gis-pro", label: "2ГИС Про" },
  { id: "database", label: "Базы данных" },
  { id: "api-sdk", label: "API и SDK" },
  { id: "vector-maps", label: "Векторные карты" },
  { id: "onpremise", label: "On-Premise" },
  { id: "cityscan", label: "2ГИС Ситискан" },
  { id: "geoflow-monitoring", label: "2ГИС ГеоПоток: Мониторинг" },
  { id: "geoflow-logistics", label: "2ГИС ГеоПоток: Логистика" },
  { id: "mcp-server", label: "2ГИС MCP-сервер" },
  { id: "custom-solutions", label: "Индивидуальные решения" },
  { id: "other", label: "Другое" },
];

function CountryFlag({ country }: { country: Country }) {
  const FlagIcon = FlagIcons[country.iso as keyof typeof FlagIcons];
  return (
    <span className={styles.countryFlag} aria-hidden="true">
      {FlagIcon ? <FlagIcon /> : <span>{country.iso}</span>}
    </span>
  );
}

function PhonePrefix({ disabled, onSelect }: { disabled: boolean; onSelect?: () => void }) {
  const [country, setCountry] = useState(countries[0]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const selectorRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (open) optionRefs.current[activeIndex]?.focus();
  }, [open, activeIndex]);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!selectorRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  function choose(nextCountry: Country) {
    setCountry(nextCountry);
    setOpen(false);
    onSelect?.();
    buttonRef.current?.focus();
  }

  function handleOptionKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(0, Math.min(countries.length - 1, index + (event.key === "ArrowDown" ? 1 : -1))));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActiveIndex(event.key === "Home" ? 0 : countries.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(countries[activeIndex]);
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div className={styles.countrySelector} ref={selectorRef} onBlurCapture={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
    }}>
      <button
        ref={buttonRef}
        className={styles.phonePrefix}
        type="button"
        disabled={disabled}
        aria-label={`Выбрать код страны, сейчас ${country.name} ${country.code}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="lead-phone-countries"
        onClick={() => { setActiveIndex(countries.indexOf(country)); setOpen((current) => !current); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex(countries.indexOf(country));
            setOpen(true);
          }
        }}
      >
        <CountryFlag country={country} />
        <img className={styles.flagChevron} src={`${assetPath}flag-chevron.svg`} alt="" aria-hidden="true" />
      </button>
      <input type="hidden" name="phoneCountry" value={country.iso} />
      <input type="hidden" name="phoneCountryCode" value={country.code} />
      {open && (
        <ul className={styles.countryList} id="lead-phone-countries" role="listbox" aria-label="Код страны" onKeyDown={handleOptionKeyDown}>
          {countries.map((option, index) => (
            <li
              key={option.iso}
              ref={(node) => { optionRefs.current[index] = node; }}
              className={styles.countryOption}
              role="option"
              aria-selected={option.iso === country.iso}
              tabIndex={index === activeIndex ? 0 : -1}
              onClick={() => choose(option)}
            >
              <CountryFlag country={option} />
              <span className={styles.countryName}>{option.name}</span>
              <span className={styles.countryCode}>{option.code}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function isFieldValid(target: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
  if (target.name === "fullName") return target.value.trim().length > 0 && target.checkValidity();
  if (target.name === "phone") {
    const value = target.value.trim();
    if (!value) return true;
    const digitCount = (value.match(/\d/g) ?? []).length;
    return /^\+?[\d\s().-]+$/.test(value) && digitCount >= 6 && digitCount <= 15;
  }
  return target.checkValidity();
}

export function TextField({
  name, label, error, invalid, disabled, required, type = "text", autoComplete, inputMode, phonePrefix, multiline, onCountryChange, idPrefix = "lead",
}: TextFieldProps) {
  const errorId = `${idPrefix}-${name}-error`;
  const control = multiline ? (
    <textarea
      name={name}
      rows={4}
      placeholder=" "
      disabled={disabled}
      aria-invalid={invalid}
      aria-describedby={invalid ? errorId : undefined}
    />
  ) : (
    <input
      name={name}
      type={type}
      autoComplete={autoComplete}
      inputMode={inputMode}
      required={required}
      placeholder=" "
      disabled={disabled}
      aria-invalid={invalid}
      aria-describedby={invalid ? errorId : undefined}
    />
  );

  const ControlTag = phonePrefix ? "label" : "span";
  const fieldContent = (
    <>
      {phonePrefix && <PhonePrefix disabled={disabled} onSelect={onCountryChange} />}
      <ControlTag className={styles.control}>
        {control}
        <span className={styles.floatLabel}>{label}</span>
      </ControlTag>
    </>
  );

  return (
    <div className={`${styles.fieldWrap} ${multiline ? styles.taskField : ""}`} data-invalid={invalid}>
      {phonePrefix ? (
        <div className={`${styles.field} ${styles.phoneField}`}>{fieldContent}</div>
      ) : (
        <label className={`${styles.field} ${multiline ? styles.multilineField : ""}`}>{fieldContent}</label>
      )}
      {invalid && <span className={styles.errorText} id={errorId} role="alert">{error}</span>}
    </div>
  );
}

export function LeadForm({
  title,
  productId,
  productLabel,
  submitLabel = "Отправить заявку",
  action,
  disabledFields = [],
}: LeadFormProps) {
  const [previewMessage, setPreviewMessage] = useState("");
  const [touched, setTouched] = useState<FieldName[]>([]);
  const [invalidFields, setInvalidFields] = useState<FieldName[]>([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [productOpen, setProductOpen] = useState(false);
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const productRef = useRef<HTMLDivElement>(null);
  const productButtonRef = useRef<HTMLButtonElement>(null);
  const productOptionRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (productOpen) productOptionRefs.current[activeProductIndex]?.focus();
  }, [productOpen, activeProductIndex]);

  useEffect(() => {
    if (!productOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!productRef.current?.contains(event.target as Node)) setProductOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [productOpen]);

  function isField(target: EventTarget): target is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement {
    return target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement;
  }

  function syncValidity(target: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
    if (target.type === "hidden" || !target.name) return;
    const name = target.name as FieldName;
    const invalid = !isFieldValid(target);
    setInvalidFields((current) => invalid
      ? current.includes(name) ? current : [...current, name]
      : current.filter((field) => field !== name));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const fields = Array.from(event.currentTarget.elements).filter(
      (element): element is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
        element instanceof HTMLInputElement || element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement,
    );
    const invalid = fields.filter((field) => field.type !== "hidden" && !isFieldValid(field));
    if (invalid.length) {
      event.preventDefault();
      setPreviewMessage("");
      setInvalidFields(invalid.map((field) => field.name as FieldName));
      if (invalid[0].name === "productId") productButtonRef.current?.focus();
      else invalid[0].focus();
      return;
    }
    if (!action) {
      event.preventDefault();
      setPreviewMessage("Форма готова к проверке. Отправка заявок пока не подключена.");
    }
  }

  const isInvalid = (name: FieldName) => invalidFields.includes(name);
  const isDisabled = (name: FieldName) => disabledFields.includes(name);
  const availableProducts = productOptions.some((option) => option.id === productId)
    ? productOptions
    : [{ id: productId, label: productLabel }, ...productOptions];

  function chooseProduct(value: string) {
    setSelectedProduct(value);
    setProductOpen(false);
    setTouched((current) => current.includes("productId") ? current : [...current, "productId"]);
    setInvalidFields((current) => current.filter((field) => field !== "productId"));
    setPreviewMessage("");
    productButtonRef.current?.focus();
  }

  function handleProductKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setProductOpen(false);
      productButtonRef.current?.focus();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setActiveProductIndex((index) => Math.max(0, Math.min(availableProducts.length - 1, index + (event.key === "ArrowDown" ? 1 : -1))));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActiveProductIndex(event.key === "Home" ? 0 : availableProducts.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      chooseProduct(availableProducts[activeProductIndex].id);
    } else if (event.key === "Tab") {
      setProductOpen(false);
    }
  }

  return (
    <section className={styles.section} id="lead-form" aria-labelledby="lead-form-title">
      <div className={styles.card}>
        <h2 id="lead-form-title">{title}</h2>
        <div className={styles.body}>
          <form
            className={styles.form}
            action={action}
            method="post"
            noValidate
            onSubmit={handleSubmit}
            onBlurCapture={(event) => {
              if (!isField(event.target) || event.target.type === "hidden") return;
              const name = event.target.name as FieldName;
              setTouched((current) => current.includes(name) ? current : [...current, name]);
              syncValidity(event.target);
            }}
            onChangeCapture={(event) => {
              setPreviewMessage("");
              if (isField(event.target) && (touched.includes(event.target.name as FieldName) || invalidFields.includes(event.target.name as FieldName))) {
                syncValidity(event.target);
              }
            }}
          >
            <input type="hidden" name="pageProductId" value={productId} />
            <div className={styles.fields}>
              <TextField name="fullName" label="Имя и фамилия" error="Укажите имя и фамилию" invalid={isInvalid("fullName")} disabled={isDisabled("fullName")} autoComplete="name" required />
              <TextField name="city" label="Город" error="Проверьте город" invalid={isInvalid("city")} disabled={isDisabled("city")} autoComplete="address-level2" />
              <TextField name="phone" label="Телефон" error="Проверьте телефон" invalid={isInvalid("phone")} disabled={isDisabled("phone")} type="tel" autoComplete="tel" inputMode="tel" phonePrefix onCountryChange={() => setPreviewMessage("")} />
              <TextField name="email" label="Эл. почта" error="Укажите корректную эл. почту" invalid={isInvalid("email")} disabled={isDisabled("email")} type="email" autoComplete="email" required />
              <TextField name="company" label="Компания" error="Проверьте компанию" invalid={isInvalid("company")} disabled={isDisabled("company")} autoComplete="organization" />
              <div className={styles.fieldWrap} data-invalid={isInvalid("productId")} ref={productRef} onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setProductOpen(false);
                  if (!selectedProduct && !isDisabled("productId")) {
                    setInvalidFields((current) => current.includes("productId") ? current : [...current, "productId"]);
                  }
                }
              }}>
                <div className={`${styles.field} ${styles.productField}`}>
                  <select className={styles.productNativeSelect} name="productId" value={selectedProduct} required disabled={isDisabled("productId")} aria-hidden="true" tabIndex={-1} onChange={(event) => chooseProduct(event.target.value)}>
                    <option value="" disabled>Выберите продукт</option>
                    {availableProducts.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
                  </select>
                  <button ref={productButtonRef} className={styles.productTrigger} type="button" role="combobox" aria-label="Выберите продукт" aria-haspopup="listbox" aria-expanded={productOpen} aria-controls="lead-product-options" aria-required="true" aria-invalid={isInvalid("productId")} aria-describedby={isInvalid("productId") ? "lead-productId-error" : undefined} disabled={isDisabled("productId")} onClick={() => {
                    setTouched((current) => current.includes("productId") ? current : [...current, "productId"]);
                    setActiveProductIndex(Math.max(0, availableProducts.findIndex((option) => option.id === selectedProduct)));
                    setProductOpen((current) => !current);
                  }} onKeyDown={(event) => {
                    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                      event.preventDefault();
                      setActiveProductIndex(Math.max(0, availableProducts.findIndex((option) => option.id === selectedProduct)));
                      setProductOpen(true);
                    }
                  }}>
                    <span className={`${styles.floatLabel} ${selectedProduct || productOpen ? styles.productFloatLabel : ""}`}>Выберите продукт</span>
                    {selectedProduct && <span className={styles.productValue}>{availableProducts.find((option) => option.id === selectedProduct)?.label}</span>}
                    <img src={`${assetPath}clear.svg`} alt="" aria-hidden="true" />
                  </button>
                </div>
                {productOpen && <ul className={styles.productList} id="lead-product-options" role="listbox" aria-label="Продукты" onKeyDown={handleProductKeyDown}>
                  {availableProducts.map((option, index) => <li key={option.id} ref={(node) => { productOptionRefs.current[index] = node; }} role="option" aria-selected={selectedProduct === option.id} tabIndex={index === activeProductIndex ? 0 : -1} className={styles.productOption} onClick={() => chooseProduct(option.id)}>{option.label}</li>)}
                </ul>}
                {isInvalid("productId") && <span className={styles.errorText} id="lead-productId-error" role="alert">Выберите продукт</span>}
              </div>
              <TextField name="task" label="Опишите задачу" error="Проверьте описание задачи" invalid={isInvalid("task")} disabled={isDisabled("task")} multiline />
            </div>
            <div className={styles.formFooter}>
              <button type="submit">{submitLabel}</button>
              <p className={styles.legal}>
                Нажимая на кнопку «Отправить», вы принимаете условия{" "}
                <a href="https://law.2gis.ru/licensing-agreement/" target="_blank" rel="noopener noreferrer">Лицензионного соглашения</a>.
                {" "}Условия и цели обработки персональных данных определены в{" "}
                <a href="https://law.2gis.ru/privacy/" target="_blank" rel="noopener noreferrer">Политике конфиденциальности</a>.
                {" "}<a href="https://law.2gis.ru/personal-data-dublgis/" target="_blank" rel="noopener noreferrer">Политика обработки персональных данных</a>.
              </p>
            </div>
            {previewMessage && <p className={styles.previewMessage} role="status">{previewMessage}</p>}
          </form>
          <img className={styles.illustration} src={publicAsset("/images/lead-form/illustration.png")} alt="" />
        </div>
      </div>
      <div className={styles.contacts}>
        <div className={styles.contactItem}>
          <img src={`${assetPath}contact-icon.svg`} alt="" />
          <a href="tel:+79665000050">+7 966 500-00-50</a>
        </div>
        <div className={styles.contactItem}>
          <span>Контактный номер</span>
          <a href="tel:88002003600">8 800 200-36-00</a>
        </div>
        <div className={styles.contactItem}>
          <span>Показать офисы на карте</span>
          <a href="mailto:dev@2gis.ru">dev@2gis.ru</a>
        </div>
      </div>
    </section>
  );
}
