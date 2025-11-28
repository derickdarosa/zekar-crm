import { useState } from 'react';
import Input from '../../atoms/Input';
import Textarea from '../../atoms/Textarea';
import Button from '../../atoms/Button';
import Label from '../../atoms/Label';
import styles from './LeadForm.module.css';

export interface LeadFormData {
  name: string;
  phone: string;
  captured_at: string;
  niche: string;
  city: string;
  state: string;
  website?: string;
}

export interface LeadFormProps {
  initialData?: Partial<LeadFormData>;
  onSubmit: (data: LeadFormData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

export default function LeadForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}: LeadFormProps) {
  const [formData, setFormData] = useState<LeadFormData>({
    name: initialData?.name || '',
    phone: initialData?.phone || '',
    captured_at: initialData?.captured_at || new Date().toISOString().split('T')[0],
    niche: initialData?.niche || '',
    city: initialData?.city || '',
    state: initialData?.state || '',
    website: initialData?.website || '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Convert date to ISO8601 format
    const submitData = {
      ...formData,
      captured_at: new Date(formData.captured_at).toISOString(),
    };
    
    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.formGroup}>
        <Label htmlFor="name" required>
          Nome
        </Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Nome do lead"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <Label htmlFor="phone" required>
          Telefone
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="(00) 00000-0000"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <Label htmlFor="captured_at" required>
          Data Captura
        </Label>
        <Input
          id="captured_at"
          name="captured_at"
          type="date"
          value={formData.captured_at}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <Label htmlFor="niche" required>
          Nicho
        </Label>
        <Input
          id="niche"
          name="niche"
          value={formData.niche}
          onChange={handleChange}
          placeholder="Ex: E-commerce, Consultoria, etc."
          required
        />
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <Label htmlFor="city" required>
            Cidade
          </Label>
          <Input
            id="city"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Cidade"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <Label htmlFor="state" required>
            Estado
          </Label>
          <select
            id="state"
            name="state"
            value={formData.state}
            onChange={handleChange}
            className={styles.select}
            required
          >
            <option value="">Selecione...</option>
            <option value="AC">AC</option>
            <option value="AL">AL</option>
            <option value="AP">AP</option>
            <option value="AM">AM</option>
            <option value="BA">BA</option>
            <option value="CE">CE</option>
            <option value="DF">DF</option>
            <option value="ES">ES</option>
            <option value="GO">GO</option>
            <option value="MA">MA</option>
            <option value="MT">MT</option>
            <option value="MS">MS</option>
            <option value="MG">MG</option>
            <option value="PA">PA</option>
            <option value="PB">PB</option>
            <option value="PR">PR</option>
            <option value="PE">PE</option>
            <option value="PI">PI</option>
            <option value="RJ">RJ</option>
            <option value="RN">RN</option>
            <option value="RS">RS</option>
            <option value="RO">RO</option>
            <option value="RR">RR</option>
            <option value="SC">SC</option>
            <option value="SP">SP</option>
            <option value="SE">SE</option>
            <option value="TO">TO</option>
          </select>
        </div>
      </div>

      <div className={styles.formGroup}>
        <Label htmlFor="website">
          Possui Site
        </Label>
        <Input
          id="website"
          name="website"
          type="url"
          value={formData.website}
          onChange={handleChange}
          placeholder="https://exemplo.com.br"
        />
      </div>

      <div className={styles.actions}>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" variant="primary" isLoading={isLoading}>
          Salvar Lead
        </Button>
      </div>
    </form>
  );
}
