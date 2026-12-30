export default function FlowerArt({ type = 'versicolor', className = '' }) {
  const palettes = {
    setosa: ['#8aa9a1', '#d6e1d6', '#e6eee4'],
    versicolor: ['#827d9f', '#c9bfd8', '#eee8f0'],
    virginica: ['#967b91', '#d8bdcf', '#f0e8ed'],
  };
  const [petal, light, bg] = palettes[type] || palettes.versicolor;
  return (
    <div className={`flower-art ${className}`} style={{ background: bg }} aria-label={`${type} iris botanical illustration`} role="img">
      <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M130 248C131 201 124 162 134 115" stroke="#65856B" strokeWidth="4" strokeLinecap="round"/>
        <path d="M130 211C91 171 72 181 80 199C91 220 114 220 130 211Z" fill="#8FA88B"/>
        <path d="M132 190C164 155 187 162 181 181C174 200 151 203 132 190Z" fill="#A8B99F"/>
        <path d="M132 116C92 108 86 70 108 63C127 58 135 83 132 116Z" fill={light}/>
        <path d="M132 116C103 84 112 43 134 45C157 48 154 82 132 116Z" fill={petal}/>
        <path d="M132 116C145 76 181 69 187 91C193 112 163 123 132 116Z" fill={light}/>
        <path d="M132 116C171 106 198 131 182 147C167 162 144 141 132 116Z" fill={petal}/>
        <path d="M132 116C132 156 101 177 87 159C73 140 103 119 132 116Z" fill={petal}/>
        <path d="M132 116C110 143 117 176 139 174C161 172 154 140 132 116Z" fill={light}/>
        <path d="M132 116C130 137 137 148 150 151" stroke="#E9D7A4" strokeWidth="5" strokeLinecap="round"/>
        <circle cx="132" cy="116" r="9" fill="#D6B56E"/>
        <path d="M132 116C121 129 111 135 99 136M132 116C147 127 157 132 169 131" stroke="#F2E4B7" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <span className="flower-art-caption">BOTANICAL STUDY · 001</span>
    </div>
  );
}
