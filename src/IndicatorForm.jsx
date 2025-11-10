import { useState } from "react";
import "./IndicatorForm.css";

export default function IndicatorForm() {
  const [form, setForm] = useState({
    

    weight: "0.5",
    calculationMethod: "matematica",
    formula: "",
    target: "4.5",
    threshold: "3.8",
    frequency: "Annually",
    ownerArea: "Human Resources",
    themes: ["Leadership"],
    active: true,
  });

  const calculationMethods = ["portugues", "ingles","matematica"];
  const frequencies = ["engenharia", "medicina", "direito", "arquitetura", "programação"];
  const areas = ["engenharia", "medicina", "direito", "arquitetura", "programação"];
  const themes = ["Liderança", "Trabalho em equipe", "Comunicação", "Resolução de problemas", "Criatividade"];

  function handleChange(e) {
    const { name, value, type, checked, selectedOptions } = e.target;

    if (type === "checkbox") {
      setForm((f) => ({ ...f, [name]: checked }));
    } else if (type === "select-multiple") {
      const vals = Array.from(selectedOptions).map((o) => o.value);
      setForm((f) => ({ ...f, [name]: vals }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitting Indicator:", form);
    alert("Saved! (Check the console for the payload)");
  }

  return (
    <div className="indicator-page">
      <form className="indicator-card" onSubmit={handleSubmit}>
        <h1 className="indicator-title">formuario de inscrição</h1>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="nome">Nome</label>
            <input
              id="nome"
              name="nome"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Insira seu nome completo"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="code">CPF</label>
            <input
              id="code"
              name="code"
              type="text"
              value={form.code}
              onChange={handleChange}
              placeholder="xxx.xxx.xxx-xx"
              required
            />
          </div>
        </div>

        <h2 className="section-title">Media escolar</h2>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="weight">Ensino Medio</label>
            <input
              id="weight"
              name="weight"
              type="number"
              inputMode="decimal"
              step="0.1"
              value={form.weight}
              onChange={handleChange}
              placeholder="0.5"
            />
          </div>



          

          <div className="form-field">
            <label htmlFor="calculationMethod">Materia</label>
            <select
              id="calculationMethod"
              name="calculationMethod"
              value={form.calculationMethod}
              onChange={handleChange}
            >
              {calculationMethods.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="formula">algum projeto extra curricular ? </label>
          <textarea
            id="formula"
            name="formula"
            rows={3}
            value={form.formula}
            onChange={handleChange}
            placeholder="Nos conte sobre"
          />
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="target">Idade</label>
            <input
              id="target"
              name="target"
              type="number"
              inputMode="decimal"
              step="0.1"
              value={form.target}
              onChange={handleChange}
              placeholder="4.5"
            />
          </div>

        
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="frequency">Qual sua primeira opção ?</label>
            <select
              id="frequency"
              name="frequency"
              value={form.frequency}
              onChange={handleChange}
            >
              {frequencies.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="ownerArea">Qual sua segunda opção ?</label>
            <select
              id="ownerArea"
              name="ownerArea"
              value={form.ownerArea}
              onChange={handleChange}
            >
              {areas.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
        </div>


        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="themes">Qual maior habilidade ?(s)</label>
            <select
              id="themes"
              name="themes"
              multiple
              value={form.themes}
              onChange={handleChange}
              aria-describedby="themesHelp"
            >
              {themes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <small id="themesHelp" className="help-text">
              Hold Ctrl/Cmd to select multiple.
            </small>
          </div>

          <div className="form-field switch-field">
            <label htmlFor="active">Active</label>
            <label className="switch">
              <input
                id="active"
                name="active"
                type="checkbox"
                checked={form.active}
                onChange={handleChange}
              />
              <span className="slider" />
            </label>
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="primary">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
