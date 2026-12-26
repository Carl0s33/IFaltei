type LinkNativo = { path: string; initial: boolean };

export function redirectSystemPath({ path, initial }: LinkNativo) {
  // A sessão do navegador recebe o retorno OAuth. Não desmonte a tela que a iniciou.
  if (/^ifaltei:\/\/login\/?(?:[?#]|$)/i.test(path)) {
    return initial ? '/' : null;
  }
  return path;
}
