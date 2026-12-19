# Changelog

## [1.5.0-rc.129](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.128...v1.5.0-rc.129) (2026-12-19)


### Features

* Resources de saída para User e Reserva (lista de permissão) ([534b4dc](https://github.com/uniespacos/uniespacos/commit/534b4dc1fc5f149f26ebb807329d0e8400749ac7))
* toast para parâmetro de URL inválido e ConflictInfo alinhado ao backend ([4b33360](https://github.com/uniespacos/uniespacos/commit/4b333601247c87fb7ef742398218bf6a0c687280))


### Bug Fixes

* correções da auditoria de qualidade do backend (bugs, conflito único, jobs com retry, repositórios e LGPD) ([5d822e6](https://github.com/uniespacos/uniespacos/commit/5d822e6ddf22ab3a440711102bfbd3e28d2a1502))
* edição de espaço não notifica gestores e efeitos saem da transação ([73b45d0](https://github.com/uniespacos/uniespacos/commit/73b45d0b6c3e85562d53890f620bed934f7835c7))
* efeito pós-commit nunca faz o job reprocessar a reserva ([630405d](https://github.com/uniespacos/uniespacos/commit/630405d5f8465a15839b386f976fdcd39e93d990))
* escopo institucional sem instituição nega acesso aos relatórios ([4b29f57](https://github.com/uniespacos/uniespacos/commit/4b29f5771a9be947bc4401356920acbbd1d190eb))
* mensagem de erro ao usuário só repassa exceção de domínio ([ce8bdbe](https://github.com/uniespacos/uniespacos/commit/ce8bdbecf35587acc56f8495ae6cf7342a12352d))
* modal de reserva deixa de expor telefone e dados internos do solicitante ([84aa79f](https://github.com/uniespacos/uniespacos/commit/84aa79f31bf71fc33fe5d9f058e70b75aa553bc5))
* semana e filtros validados, agenda semanal única e listagem sem N+1 ([a09b6e4](https://github.com/uniespacos/uniespacos/commit/a09b6e49b16e0d423a6fbcde6ed558d58e85d703))
* tipo ReservaSolicitante reflete o payload reduzido do solicitante ([8f1e563](https://github.com/uniespacos/uniespacos/commit/8f1e563581096bac1d8d5a8427ec08948af359ab))
* Update*Request autoriza pela policy de update, não pela permissão de criar ([8e04754](https://github.com/uniespacos/uniespacos/commit/8e047548cc9288363f30768d355b73ccb8360b00))
* ValidateReservationConflictsJob retenta erro transitório ([73f395a](https://github.com/uniespacos/uniespacos/commit/73f395acd3486e6c73f78ec63999e059c13696ac))


### Performance Improvements

* BaseNotification::via resolve o gestor único uma vez por notificação ([3c5baa4](https://github.com/uniespacos/uniespacos/commit/3c5baa457c6abc6670a14db638d6c4c331e08ac1))

## [1.5.0-rc.128](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.127...v1.5.0-rc.128) (2026-11-21)


### Features

* reduz esforço mobile para reservar espaço ([7d3b350](https://github.com/uniespacos/uniespacos/commit/7d3b350b12c376fbd6a687a521bafb4208fdd920))
* reduz esforço mobile para reservar espaço (atalhos hoje/amanhã/turno, cards compactos, home reordenada) ([25dbcb1](https://github.com/uniespacos/uniespacos/commit/25dbcb124920f60d77f820cce26fc26d338fb7a1))

## [1.5.0-rc.127](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.126...v1.5.0-rc.127) (2026-11-20)


### Bug Fixes

* adaptar mensagem de sucesso da solicitacao de reserva conforme auto-aprovacao ([a2007d9](https://github.com/uniespacos/uniespacos/commit/a2007d9c1a988033dc6e32c093829a9f293cbcad))
* alertar conflito de recorrencia na revisao e filtrar reservas por sobreposicao de intervalo ([06e104e](https://github.com/uniespacos/uniespacos/commit/06e104ea33911928a7868f52a81e43733e28773a))
* corrigir achados do QA regressivo da rc.126 (QA126-01 a QA126-09) ([ef5ac5b](https://github.com/uniespacos/uniespacos/commit/ef5ac5b428118f3941b410072bd8d8837588dcc2))
* corrigir erros do PHPStan nas mudancas do QA126 ([ac20c3d](https://github.com/uniespacos/uniespacos/commit/ac20c3d5af096a21978a925393ff65f002cab6fe))
* corrigir rotulos de modulos, espacos, papeis e atalhos no modulo institucional ([93c2ea6](https://github.com/uniespacos/uniespacos/commit/93c2ea63150f8898e41248cc748e6a6b0693331e))
* definir Content-Type text/csv; charset=UTF-8 na exportacao de relatorios CSV ([a57a667](https://github.com/uniespacos/uniespacos/commit/a57a667b6c8464391a5b6084dc618374d9f3c626))
* desconectar WebSocket antes do logout e evitar requisicao 404 em UserAvatar invalido ([3bae326](https://github.com/uniespacos/uniespacos/commit/3bae32657bb40c38f23fbd161d3c12a64442ec42))
* distinguir deferida, indeferida e parcial no resumo de avaliacao dos gestores ([f02ceea](https://github.com/uniespacos/uniespacos/commit/f02ceeaaec83cd98a92f1f3b7ee457f4936eb376))
* forcar esquema https em rotas, paginacao e login quando APP_URL usa https ([02ea9f2](https://github.com/uniespacos/uniespacos/commit/02ea9f2ce7271ead68c81ce9fcb6d11019118ed0))
* traduzir textos residuais em en e es e validar paridade de placeholders i18n ([e1ec9ac](https://github.com/uniespacos/uniespacos/commit/e1ec9ac541e38187dd6a393e9fdcce8c5b595933))
* validar tipo e tamanho da foto de perfil no cliente mantendo preview anterior ([e915766](https://github.com/uniespacos/uniespacos/commit/e915766d9a473b9062af5de450c0bbacebe90bd1))

## [1.5.0-rc.126](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.125...v1.5.0-rc.126) (2026-11-20)


### Features

* solicitação de espaço com menos esforço para o usuário comum ([7ee99b8](https://github.com/uniespacos/uniespacos/commit/7ee99b8135945d5e4eb3032b8fbe7e87ce746f31))


### Bug Fixes

* reconciliar PR [#536](https://github.com/uniespacos/uniespacos/issues/536) com develop pós-1.7.0 e corrigir PHPStan ([58dd657](https://github.com/uniespacos/uniespacos/commit/58dd6571898a4272e0c887bdd6fd5770c5539108))

## [1.5.0-rc.125](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.124...v1.5.0-rc.125) (2026-11-20)


### Miscellaneous Chores

* **main:** release 1.7.0 ([02db1a0](https://github.com/uniespacos/uniespacos/commit/02db1a0332c78adee3779bfa58cc7098b3cdf0b5))
* **main:** release 1.7.0 ([205f37b](https://github.com/uniespacos/uniespacos/commit/205f37b8f5240cc06e592d9869add364b287511b))
* release 1.7.0 com Onda 2 (LGPD parte 2), performance, acessibilidade e correções de reservas ([a4b0900](https://github.com/uniespacos/uniespacos/commit/a4b09008740205a7d775957029330b4eb63b4e5c))
* sincronizar main em develop após release 1.7.0 ([90234b3](https://github.com/uniespacos/uniespacos/commit/90234b3f21a4f759cdf71d4ab7e4ef87f0116a8b))

## [1.7.0](https://github.com/uniespacos/uniespacos/compare/v1.6.1...v1.7.0) (2026-11-20)


### Features

* **frontend:** modernizar acessibilidade, temas, formulários, tabelas e imagens ([c0a9482](https://github.com/uniespacos/uniespacos/commit/c0a94824fc41f1c831a92a6f43adffaf68c3775f))
* **lgpd:** alinhar retenção a 90 dias e podar jobs pendentes vencidos (T-19g, T-19e, T-19h, T-19i) ([82d1f8e](https://github.com/uniespacos/uniespacos/commit/82d1f8e1f3e9de0f86af0ceae9d09bf2fec4a83a))
* Onda 2 parte 2 (1.7.0) — retenção, comandos operacionais LGPD, fontes locais e modernização de frontend ([6a2e1b1](https://github.com/uniespacos/uniespacos/commit/6a2e1b1d547d0faef3dbc15fd5dbed7a86a8f1fd))


### Bug Fixes

* **ci:** usa tag da imagem recém-construída no deploy de staging via workflow_dispatch ([771b00d](https://github.com/uniespacos/uniespacos/commit/771b00d33ebdfb6afbfd9a89deda9367d9c8b06a))
* **ci:** usa tag da imagem recém-construída no deploy de staging via workflow_dispatch ([b2655ef](https://github.com/uniespacos/uniespacos/commit/b2655efb811ad2fe98289e7f65fe9c934be3f3ea))
* corrige achados do QA da rc.120 pré-merge para main ([457a067](https://github.com/uniespacos/uniespacos/commit/457a0676e1bbb73c84e81cd89de9caed74db101b))
* corrige achados do QA da rc.120 pré-merge para main ([bcc1e37](https://github.com/uniespacos/uniespacos/commit/bcc1e371a53ebfae2725ff0183cc2d8dc7971201))
* corrige estouro de titulo e pendencias de i18n do QA regressivo ([b86c37d](https://github.com/uniespacos/uniespacos/commit/b86c37dee64248e4249feb7601c811992d1b84a2))
* corrige estouro de título e pendências de i18n do QA regressivo pós-[#538](https://github.com/uniespacos/uniespacos/issues/538) ([2734f19](https://github.com/uniespacos/uniespacos/commit/2734f19246d4f0546b5daf0ee6f6cf28b8e41d0b))
* corrigir recorrência multi-semana, i18n e itens rápidos do backlog ([5142f04](https://github.com/uniespacos/uniespacos/commit/5142f0475941e6f9be5efbada36ab349bbd6eb3f))
* corrigir reservas em múltiplas semanas/turnos e otimizar performance ([7bea020](https://github.com/uniespacos/uniespacos/commit/7bea020c478d6ed9824d939ceefa14954d05fa43))
* corrigir reservas em múltiplas semanas/turnos e otimizar performance ([284738e](https://github.com/uniespacos/uniespacos/commit/284738e0c3cbd0a10ac81b06e1631422dcaf78d7))
* **deploy:** trata SIGQUIT no scheduler, define stop_signal SIGTERM nos serviços CLI e adiciona keepalive SSH ([f0b55e1](https://github.com/uniespacos/uniespacos/commit/f0b55e19426ff6d5c7a40a03f2de426c8cb5765b))
* **deploy:** trata SIGQUIT no scheduler, define stop_signal SIGTERM nos serviços CLI e adiciona keepalive SSH ([582afbd](https://github.com/uniespacos/uniespacos/commit/582afbd4a37063c86ae9e606dd3cc81c2f38feff))
* exibir aviso em reserva cancelada para gestor, otimizar performance e fechar T-31c ([717cd72](https://github.com/uniespacos/uniespacos/commit/717cd72218348d4f6083b0aab66466f59b62e3c5))
* exibir aviso em reserva cancelada para gestor, otimizar performance e fechar T-31c ([3bdcb2b](https://github.com/uniespacos/uniespacos/commit/3bdcb2b28f9a361b684dcf79a1af7d17c6202c1f))
* **reservas:** 'todas as ocorrências' propaga a edição e detalhes respeitam a semana da URL ([59a085a](https://github.com/uniespacos/uniespacos/commit/59a085ac75138cc7279fedf9fabe4a7234c8e61f))
* **reservas:** correções do QA da rc.119 no fluxo de recorrência e edição ([e198147](https://github.com/uniespacos/uniespacos/commit/e1981477f76643a6d2d36e4c245f06bd42011f50))
* **reservas:** edição de uma semana grava por chave e conflito cita data e horário ([906e715](https://github.com/uniespacos/uniespacos/commit/906e715a19109eb907ac97f95042fcf1676e473f))
* **reservas:** revisão mostra os horários que serão gravados e data inicial derivada dos horários ([ae2abc1](https://github.com/uniespacos/uniespacos/commit/ae2abc1f5ac06cec0a0e8f6fa4739d2ce5d377b5))
* resolver tipagem no PHPStan em ExpansaoHorariosService ([ab2e2dc](https://github.com/uniespacos/uniespacos/commit/ab2e2dce7fc364b7606a2a8b62e85d96646210bc))
* usar i18n na recorrencia e preservar selecoes explicitas por semana ([f9204c9](https://github.com/uniespacos/uniespacos/commit/f9204c91dafa9a18bdc3d4f336832dade3aca6bc))
* validar recorrencia no envio e concluir itens rapidos do backlog ([e035b46](https://github.com/uniespacos/uniespacos/commit/e035b46f3bf661c280a1d3d30bb7ce6401303eeb))


### Miscellaneous Chores

* **develop:** release 1.5.0-rc.115 ([ca156aa](https://github.com/uniespacos/uniespacos/commit/ca156aa063bf8a3b74bfc119c42ea5a72dde5bf4))
* **develop:** release 1.5.0-rc.115 ([89ad071](https://github.com/uniespacos/uniespacos/commit/89ad071afae41fb24297784ff466d2a85faa7116))
* **develop:** release 1.5.0-rc.116 ([d35129f](https://github.com/uniespacos/uniespacos/commit/d35129f862729397cfe8a0add621db459596719c))
* **develop:** release 1.5.0-rc.116 ([c343c12](https://github.com/uniespacos/uniespacos/commit/c343c1245ded95d5f2e143d5fc68298bb68da47f))
* **develop:** release 1.5.0-rc.117 ([66705ef](https://github.com/uniespacos/uniespacos/commit/66705ef859b0f3dd148c54b732f309d596e6fa92))
* **develop:** release 1.5.0-rc.117 ([12f2850](https://github.com/uniespacos/uniespacos/commit/12f28507f865f13820fe37f71c90900e57f84529))
* **develop:** release 1.5.0-rc.118 ([ec6aee2](https://github.com/uniespacos/uniespacos/commit/ec6aee2b0b2e38560e65c9dc45220e1238836220))
* **develop:** release 1.5.0-rc.118 ([6c2860f](https://github.com/uniespacos/uniespacos/commit/6c2860fd9fd468fc45ac73ae1ec7e9ab53674efb))
* **develop:** release 1.5.0-rc.119 ([13eb53c](https://github.com/uniespacos/uniespacos/commit/13eb53cf96bb845a23454e729446035a737a1178))
* **develop:** release 1.5.0-rc.119 ([40f1920](https://github.com/uniespacos/uniespacos/commit/40f1920a536799ea55b56dfe580895b29dae3929))
* **develop:** release 1.5.0-rc.120 ([8865346](https://github.com/uniespacos/uniespacos/commit/8865346bf2f4a53f7e4b9eb7acd1b0d1bdce7acc))
* **develop:** release 1.5.0-rc.120 ([77f9677](https://github.com/uniespacos/uniespacos/commit/77f9677ca82da2ada8ec674e8cb9cdde356b8a24))
* **develop:** release 1.5.0-rc.121 ([6a4bfcf](https://github.com/uniespacos/uniespacos/commit/6a4bfcf671225edd32a475f59ee7a707f2581d16))
* **develop:** release 1.5.0-rc.121 ([99cce4f](https://github.com/uniespacos/uniespacos/commit/99cce4fdf281c792cb27b922cde4a25692520620))
* **develop:** release 1.5.0-rc.122 ([6e3e87d](https://github.com/uniespacos/uniespacos/commit/6e3e87df76fcc0bec92ea4f14a3d0e689aa8a32e))
* **develop:** release 1.5.0-rc.122 ([22d771d](https://github.com/uniespacos/uniespacos/commit/22d771d6468827371c9135df1d7dbcd5212c1032))
* **develop:** release 1.5.0-rc.123 ([b2d0e66](https://github.com/uniespacos/uniespacos/commit/b2d0e66e4606d3db6d35bcfd1106c23ed4f54c8b))
* **develop:** release 1.5.0-rc.123 ([a0a2dd4](https://github.com/uniespacos/uniespacos/commit/a0a2dd41a838b89a9f85b90e3079d485008672ae))
* **develop:** release 1.5.0-rc.124 ([8bcf7f1](https://github.com/uniespacos/uniespacos/commit/8bcf7f115960f85e85ed841da8b702018ba65cc1))
* **develop:** release 1.5.0-rc.124 ([e02e16a](https://github.com/uniespacos/uniespacos/commit/e02e16a4142c939904fb68c7d4c54f178dc83e8d))
* release 1.7.0 com Onda 2 (LGPD parte 2), performance, acessibilidade e correções de reservas ([a4b0900](https://github.com/uniespacos/uniespacos/commit/a4b09008740205a7d775957029330b4eb63b4e5c))
* sincronizar main em develop após release 1.6.1 ([69586f4](https://github.com/uniespacos/uniespacos/commit/69586f4d2fff2ee4c003f45529e07e4bb5b7925c))

## [1.5.0-rc.124](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.123...v1.5.0-rc.124) (2026-11-20)


### Bug Fixes

* **ci:** usa tag da imagem recém-construída no deploy de staging via workflow_dispatch ([771b00d](https://github.com/uniespacos/uniespacos/commit/771b00d33ebdfb6afbfd9a89deda9367d9c8b06a))
* **ci:** usa tag da imagem recém-construída no deploy de staging via workflow_dispatch ([b2655ef](https://github.com/uniespacos/uniespacos/commit/b2655efb811ad2fe98289e7f65fe9c934be3f3ea))

## [1.5.0-rc.123](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.122...v1.5.0-rc.123) (2026-11-19)


### Bug Fixes

* **deploy:** trata SIGQUIT no scheduler, define stop_signal SIGTERM nos serviços CLI e adiciona keepalive SSH ([f0b55e1](https://github.com/uniespacos/uniespacos/commit/f0b55e19426ff6d5c7a40a03f2de426c8cb5765b))
* **deploy:** trata SIGQUIT no scheduler, define stop_signal SIGTERM nos serviços CLI e adiciona keepalive SSH ([582afbd](https://github.com/uniespacos/uniespacos/commit/582afbd4a37063c86ae9e606dd3cc81c2f38feff))

## [1.5.0-rc.122](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.121...v1.5.0-rc.122) (2026-11-19)


### Bug Fixes

* corrige estouro de titulo e pendencias de i18n do QA regressivo ([b86c37d](https://github.com/uniespacos/uniespacos/commit/b86c37dee64248e4249feb7601c811992d1b84a2))
* corrige estouro de título e pendências de i18n do QA regressivo pós-[#538](https://github.com/uniespacos/uniespacos/issues/538) ([2734f19](https://github.com/uniespacos/uniespacos/commit/2734f19246d4f0546b5daf0ee6f6cf28b8e41d0b))

## [1.5.0-rc.121](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.120...v1.5.0-rc.121) (2026-11-19)


### Bug Fixes

* corrige achados do QA da rc.120 pré-merge para main ([457a067](https://github.com/uniespacos/uniespacos/commit/457a0676e1bbb73c84e81cd89de9caed74db101b))
* corrige achados do QA da rc.120 pré-merge para main ([bcc1e37](https://github.com/uniespacos/uniespacos/commit/bcc1e371a53ebfae2725ff0183cc2d8dc7971201))

## [1.5.0-rc.120](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.119...v1.5.0-rc.120) (2026-11-19)


### Bug Fixes

* **reservas:** 'todas as ocorrências' propaga a edição e detalhes respeitam a semana da URL ([59a085a](https://github.com/uniespacos/uniespacos/commit/59a085ac75138cc7279fedf9fabe4a7234c8e61f))
* **reservas:** correções do QA da rc.119 no fluxo de recorrência e edição ([e198147](https://github.com/uniespacos/uniespacos/commit/e1981477f76643a6d2d36e4c245f06bd42011f50))
* **reservas:** edição de uma semana grava por chave e conflito cita data e horário ([906e715](https://github.com/uniespacos/uniespacos/commit/906e715a19109eb907ac97f95042fcf1676e473f))
* **reservas:** revisão mostra os horários que serão gravados e data inicial derivada dos horários ([ae2abc1](https://github.com/uniespacos/uniespacos/commit/ae2abc1f5ac06cec0a0e8f6fa4739d2ce5d377b5))

## [1.5.0-rc.119](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.118...v1.5.0-rc.119) (2026-11-15)


### Bug Fixes

* corrigir recorrência multi-semana, i18n e itens rápidos do backlog ([5142f04](https://github.com/uniespacos/uniespacos/commit/5142f0475941e6f9be5efbada36ab349bbd6eb3f))
* usar i18n na recorrencia e preservar selecoes explicitas por semana ([f9204c9](https://github.com/uniespacos/uniespacos/commit/f9204c91dafa9a18bdc3d4f336832dade3aca6bc))
* validar recorrencia no envio e concluir itens rapidos do backlog ([e035b46](https://github.com/uniespacos/uniespacos/commit/e035b46f3bf661c280a1d3d30bb7ce6401303eeb))

## [1.5.0-rc.118](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.117...v1.5.0-rc.118) (2026-11-15)


### Bug Fixes

* corrigir reservas em múltiplas semanas/turnos e otimizar performance ([7bea020](https://github.com/uniespacos/uniespacos/commit/7bea020c478d6ed9824d939ceefa14954d05fa43))
* corrigir reservas em múltiplas semanas/turnos e otimizar performance ([284738e](https://github.com/uniespacos/uniespacos/commit/284738e0c3cbd0a10ac81b06e1631422dcaf78d7))
* resolver tipagem no PHPStan em ExpansaoHorariosService ([ab2e2dc](https://github.com/uniespacos/uniespacos/commit/ab2e2dce7fc364b7606a2a8b62e85d96646210bc))

## [1.5.0-rc.117](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.116...v1.5.0-rc.117) (2026-11-14)


### Bug Fixes

* exibir aviso em reserva cancelada para gestor, otimizar performance e fechar T-31c ([717cd72](https://github.com/uniespacos/uniespacos/commit/717cd72218348d4f6083b0aab66466f59b62e3c5))
* exibir aviso em reserva cancelada para gestor, otimizar performance e fechar T-31c ([3bdcb2b](https://github.com/uniespacos/uniespacos/commit/3bdcb2b28f9a361b684dcf79a1af7d17c6202c1f))

## [1.5.0-rc.116](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.115...v1.5.0-rc.116) (2026-11-14)


### Features

* Onda 2 parte 2 (1.7.0) — retenção, comandos operacionais LGPD, fontes locais e modernização de frontend ([6a2e1b1](https://github.com/uniespacos/uniespacos/commit/6a2e1b1d547d0faef3dbc15fd5dbed7a86a8f1fd))

## [1.5.0-rc.115](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.114...v1.5.0-rc.115) (2026-11-14)


### Miscellaneous Chores

* **main:** release 1.6.1 ([6e564eb](https://github.com/uniespacos/uniespacos/commit/6e564eb442c04db67df9a1e8ade158f06004bf0c))
* **main:** release 1.6.1 ([648fc5e](https://github.com/uniespacos/uniespacos/commit/648fc5e36098c174f5a1318a2b5e94f96155e153))
* release 1.6.1 com a estabilidade da v1, parte 1 (S26 e S14) ([c85c806](https://github.com/uniespacos/uniespacos/commit/c85c8063063134945b3613dd1bb81d4cca70ce07))
* sincronizar main em develop após release 1.6.1 ([69586f4](https://github.com/uniespacos/uniespacos/commit/69586f4d2fff2ee4c003f45529e07e4bb5b7925c))

## [1.6.1](https://github.com/uniespacos/uniespacos/compare/v1.6.0...v1.6.1) (2026-11-14)


### Bug Fixes

* estabilidade da v1, parte 1 — broadcast fora do desfecho dos jobs e modal de permissões com papéis acumulados (S26, S14) ([a94f8fd](https://github.com/uniespacos/uniespacos/commit/a94f8fd64938836a70c4a6ed466447a0058440d4))


### Miscellaneous Chores

* **develop:** release 1.5.0-rc.113 ([0db77d6](https://github.com/uniespacos/uniespacos/commit/0db77d6c50aaab0b5e23d36b0b086621790a77f5))
* **develop:** release 1.5.0-rc.113 ([6739f49](https://github.com/uniespacos/uniespacos/commit/6739f499073818dc9b3d7be6f7a67e884edb3b85))
* **develop:** release 1.5.0-rc.114 ([50ef296](https://github.com/uniespacos/uniespacos/commit/50ef296199232bf3d19ec549da6438ef716819ef))
* **develop:** release 1.5.0-rc.114 ([78d5956](https://github.com/uniespacos/uniespacos/commit/78d595607668fd5b335e901b2be93e45af4022b2))
* release 1.6.1 com a estabilidade da v1, parte 1 (S26 e S14) ([c85c806](https://github.com/uniespacos/uniespacos/commit/c85c8063063134945b3613dd1bb81d4cca70ce07))
* sincronizar main em develop após release 1.6.0 ([6490831](https://github.com/uniespacos/uniespacos/commit/6490831a6ffbbf7b9aa41987e49014916693c014))

## [1.5.0-rc.114](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.113...v1.5.0-rc.114) (2026-11-06)


### Bug Fixes

* estabilidade da v1, parte 1 — broadcast fora do desfecho dos jobs e modal de permissões com papéis acumulados (S26, S14) ([a94f8fd](https://github.com/uniespacos/uniespacos/commit/a94f8fd64938836a70c4a6ed466447a0058440d4))

## [1.5.0-rc.113](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.112...v1.5.0-rc.113) (2026-11-06)


### Miscellaneous Chores

* **main:** release 1.6.0 ([7ecb96d](https://github.com/uniespacos/uniespacos/commit/7ecb96dabd5b111ddf084e89e8694572dc6a0912))
* **main:** release 1.6.0 ([a40d030](https://github.com/uniespacos/uniespacos/commit/a40d030bbbcced86f5da33282feb6c6a3a4cbbc3))
* release 1.6.0 com a retenção de dados e o broadcast mínimo ([8cc8177](https://github.com/uniespacos/uniespacos/commit/8cc8177c20c31726de05ab9bf205e6fafa6908ca))
* sincronizar main em develop após release 1.6.0 ([6490831](https://github.com/uniespacos/uniespacos/commit/6490831a6ffbbf7b9aa41987e49014916693c014))

## [1.6.0](https://github.com/uniespacos/uniespacos/compare/v1.5.0...v1.6.0) (2026-11-06)


### Features

* **infra:** adicionar scheduler e limite de tamanho dos logs dos containers ([61efa38](https://github.com/uniespacos/uniespacos/commit/61efa388fbd0b8bbe3c5f11666f40441c31ac876))
* **lgpd:** adicionar comando para neutralizar justificativas de conflito anteriores à T-24 ([82f7bbb](https://github.com/uniespacos/uniespacos/commit/82f7bbb2fdac52eb802a55ad5789dd38943a2fec))
* **lgpd:** adicionar o comando retencao:aplicar com prazos configuráveis e poda dos logs diários ([76bb31d](https://github.com/uniespacos/uniespacos/commit/76bb31d6d6f5b8576e86d43865f36cbe30964fa1))
* **lgpd:** agendar a retenção diária às 03:30 UTC ([b83f4e7](https://github.com/uniespacos/uniespacos/commit/b83f4e743500b4f6546bd1444cd07a59cea1bce9))
* **lgpd:** retenção de dados agendada e poda dos logs diários (T-19, T-19b, T-20, T-21) ([d40f359](https://github.com/uniespacos/uniespacos/commit/d40f35939607132ba63d6edb00048e359510c0bc))


### Bug Fixes

* **lgpd:** broadcast de notificações só com campos públicos e remoção da rota JSON sem uso (T-26 d, e) ([1fe3729](https://github.com/uniespacos/uniespacos/commit/1fe372982fae45fbfce6593b972376c5a069b593))
* **lgpd:** enviar só campos públicos no broadcast de notificações e remover a rota JSON sem uso ([2e5ddb2](https://github.com/uniespacos/uniespacos/commit/2e5ddb26655f069016576f4b38a6665abad36737))


### Miscellaneous Chores

* **develop:** release 1.5.0-rc.110 ([1f0a3ce](https://github.com/uniespacos/uniespacos/commit/1f0a3ce5252a224f8401deada0b01bedb7c830be))
* **develop:** release 1.5.0-rc.110 ([e322123](https://github.com/uniespacos/uniespacos/commit/e322123497343cda1609080258bd27aa702bf694))
* **develop:** release 1.5.0-rc.111 ([a7f48a7](https://github.com/uniespacos/uniespacos/commit/a7f48a7a63fb1cddfefc2d0f596a97fad0554a90))
* **develop:** release 1.5.0-rc.111 ([190dedf](https://github.com/uniespacos/uniespacos/commit/190dedf72b8eb914abffb8bb299de76d289c9810))
* **develop:** release 1.5.0-rc.112 ([54f282c](https://github.com/uniespacos/uniespacos/commit/54f282cbbfc0db58a47bf483544a2d038338b775))
* **develop:** release 1.5.0-rc.112 ([ac286c7](https://github.com/uniespacos/uniespacos/commit/ac286c792ab9de77dbd895e51026ae7f2b4ab3f9))
* release 1.6.0 com a retenção de dados e o broadcast mínimo ([8cc8177](https://github.com/uniespacos/uniespacos/commit/8cc8177c20c31726de05ab9bf205e6fafa6908ca))
* sincronizar main em develop após release 1.5.0 ([ed71ef2](https://github.com/uniespacos/uniespacos/commit/ed71ef21dcaf4b4c8037dcd852b0d2a3dc1f89c6))
* sincronizar main em develop após release 1.5.0 ([f75d194](https://github.com/uniespacos/uniespacos/commit/f75d194248b10e18d15c738b02759c4b783f5b46))

## [1.5.0-rc.112](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.111...v1.5.0-rc.112) (2026-11-03)


### Bug Fixes

* **lgpd:** broadcast de notificações só com campos públicos e remoção da rota JSON sem uso (T-26 d, e) ([1fe3729](https://github.com/uniespacos/uniespacos/commit/1fe372982fae45fbfce6593b972376c5a069b593))
* **lgpd:** enviar só campos públicos no broadcast de notificações e remover a rota JSON sem uso ([2e5ddb2](https://github.com/uniespacos/uniespacos/commit/2e5ddb26655f069016576f4b38a6665abad36737))

## [1.5.0-rc.111](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.110...v1.5.0-rc.111) (2026-11-02)


### Features

* **infra:** adicionar scheduler e limite de tamanho dos logs dos containers ([61efa38](https://github.com/uniespacos/uniespacos/commit/61efa388fbd0b8bbe3c5f11666f40441c31ac876))
* **lgpd:** adicionar comando para neutralizar justificativas de conflito anteriores à T-24 ([82f7bbb](https://github.com/uniespacos/uniespacos/commit/82f7bbb2fdac52eb802a55ad5789dd38943a2fec))
* **lgpd:** adicionar o comando retencao:aplicar com prazos configuráveis e poda dos logs diários ([76bb31d](https://github.com/uniespacos/uniespacos/commit/76bb31d6d6f5b8576e86d43865f36cbe30964fa1))
* **lgpd:** agendar a retenção diária às 03:30 UTC ([b83f4e7](https://github.com/uniespacos/uniespacos/commit/b83f4e743500b4f6546bd1444cd07a59cea1bce9))
* **lgpd:** retenção de dados agendada e poda dos logs diários (T-19, T-19b, T-20, T-21) ([d40f359](https://github.com/uniespacos/uniespacos/commit/d40f35939607132ba63d6edb00048e359510c0bc))

## [1.5.0-rc.110](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.109...v1.5.0-rc.110) (2026-11-02)


### Miscellaneous Chores

* **main:** release 1.5.0 ([38225b7](https://github.com/uniespacos/uniespacos/commit/38225b73d75515e20ec6cec8f5fc61bf2e765ea2))
* **main:** release 1.5.0 ([d0f3f75](https://github.com/uniespacos/uniespacos/commit/d0f3f753caff9a2b1f0e21301f2f74ea287b2b6b))
* release 1.5.0 com o lote LGPD ([2e05ad1](https://github.com/uniespacos/uniespacos/commit/2e05ad1b792c780019906f950b6136f529989577))
* sincronizar main em develop após release 1.5.0 ([ed71ef2](https://github.com/uniespacos/uniespacos/commit/ed71ef21dcaf4b4c8037dcd852b0d2a3dc1f89c6))
* sincronizar main em develop após release 1.5.0 ([f75d194](https://github.com/uniespacos/uniespacos/commit/f75d194248b10e18d15c738b02759c4b783f5b46))

## [1.5.0](https://github.com/uniespacos/uniespacos/compare/v1.4.4...v1.5.0) (2026-11-02)


### Features

* **frontend:** aprimorar ergonomia e clareza dos fluxos nas telas existentes ([559e976](https://github.com/uniespacos/uniespacos/commit/559e9764afc485bbeb53325cad9d75e4a235cd21))
* **frontend:** congruência de UI/UX — acessibilidade, estado vazio e anatomia de página ([6d33289](https://github.com/uniespacos/uniespacos/commit/6d33289298629ca752bc1503131456225908bace))
* **frontend:** padronizar telas de cadastro e edição de instituição, unidade e espaço ([12a511f](https://github.com/uniespacos/uniespacos/commit/12a511ffda9ce73fd4d96a0ae1567d4208848a6f))
* **frontend:** unificar estado vazio com a molécula EmptyState ([f7f0ce6](https://github.com/uniespacos/uniespacos/commit/f7f0ce687395ab2ab68e330cd22eb2322b588f64))
* **lgpd:** adequação à LGPD (minimização, anonimização, limites de taxa e página de privacidade) ([e71d5dc](https://github.com/uniespacos/uniespacos/commit/e71d5dcd090430cdc2361f539c8b01ec7aa56d2d))
* **lgpd:** adiciona links para a política de privacidade no cadastro e nos rodapés ([bff6c6c](https://github.com/uniespacos/uniespacos/commit/bff6c6cc055b1fac56fe3785e6d5a530006170ba))
* **lgpd:** adiciona página pública da política de privacidade ([436a0dd](https://github.com/uniespacos/uniespacos/commit/436a0ddb7780dc78df400d108809b99d9f09011a))
* **lgpd:** adiciona página pública de privacidade e rodapé de e-mail, e internacionaliza mensagens flash legadas ([5933e95](https://github.com/uniespacos/uniespacos/commit/5933e95149b2c2e2874c6bad20db17edf1998618))
* **lgpd:** anonimiza a conta em vez de excluir, num serviço único (T-25) ([efe4484](https://github.com/uniespacos/uniespacos/commit/efe44847c3d3e1d093f143e5362e42bcdd6c068d))
* **lgpd:** cancela reservas pendentes ao anonimizar e filtra contas anonimizadas na lista (T-25) ([ce59195](https://github.com/uniespacos/uniespacos/commit/ce59195b314d2dd00880af5cf6c60b32d43c0676))
* **lgpd:** limita taxa de cadastro, recuperação de senha, locale e broadcasting e neutraliza o "esqueci a senha" (T-29) ([e4262fd](https://github.com/uniespacos/uniespacos/commit/e4262fd0f799bf9f04dede701a1c879973b44434))


### Bug Fixes

* corrigir tela de espaço institucional e barra dupla em URL de storage ([8e6bb54](https://github.com/uniespacos/uniespacos/commit/8e6bb54fa3fedf55e669be6c01734e8748558942))
* deixar a página de privacidade em standby, desligada por padrão ([132c703](https://github.com/uniespacos/uniespacos/commit/132c703dc553c72b712210dd3114e570cb4259da))
* deixar a página de privacidade em standby, desligada por padrão ([4775924](https://github.com/uniespacos/uniespacos/commit/477592452226ca12bcb25208b238db77401e047c))
* **frontend:** corrigir permissão do Avaliar, rotas relativas, rótulos e fuso horário ([2e28136](https://github.com/uniespacos/uniespacos/commit/2e281363202ead5bf63631d995ed8551bd573f1b))
* **frontend:** corrigir títulos e layout de cadastro/edição de módulo ([5a7a7b8](https://github.com/uniespacos/uniespacos/commit/5a7a7b8f3a0045c4dc1d5e7a0d938fcf7acc4e7f))
* **frontend:** garantir título de aba e h1 coerentes em todas as telas ([cbf0ba3](https://github.com/uniespacos/uniespacos/commit/cbf0ba3aee4f43fdff4528b7f70be94eaee36eb8))
* **frontend:** impedir overflow horizontal do conteúdo com sidebar recolhida ([8d7b577](https://github.com/uniespacos/uniespacos/commit/8d7b577be6afd83922f4c6f724709ce0064f81e0))
* **frontend:** nomes acessíveis em botões e campos e alvos de toque no mobile ([11b33c7](https://github.com/uniespacos/uniespacos/commit/11b33c727ab46eb9e4390dd6147675e1ea7d2c5a))
* **frontend:** ReservaCard não quebra com horários parciais do dashboard ([72b5009](https://github.com/uniespacos/uniespacos/commit/72b50093e11d388eef6e6cc4151d2d5c8477df4b))
* **frontend:** ReservaCard não quebra com horários parciais do dashboard ([4ba03ba](https://github.com/uniespacos/uniespacos/commit/4ba03bab8986c19d6145ae971cfa38530f0f8d31))
* **frontend:** trocar a recorrência não sobrescreve a data inicial escolhida ([f28ad2d](https://github.com/uniespacos/uniespacos/commit/f28ad2d8bf577efa870dffe339ff7143585f9363))
* **frontend:** unificar montagem de URL de imagens de storage ([195cd55](https://github.com/uniespacos/uniespacos/commit/195cd55599a9739c810bcc7624e8a6f71db7dbfd))
* **lgpd:** cifra o histórico do navegador e limpa no logout e na autoexclusão ([5095aa0](https://github.com/uniespacos/uniespacos/commit/5095aa09a225b8c4bf89fe691b638e0b207aa194))
* **lgpd:** internacionaliza a mensagem de erro da foto de perfil (pt-BR, en, es) ([aff66e4](https://github.com/uniespacos/uniespacos/commit/aff66e46b685e0aec39ad73a582f7e4becc47427))
* **lgpd:** internacionaliza os prefixos "Erro ao" dos módulos institucionais e a notificação de falha na reserva ([1d53bc2](https://github.com/uniespacos/uniespacos/commit/1d53bc229aeed05207ecc73440189cbf1492c9ff))
* **lgpd:** internacionaliza os textos novos da T-24 (pt-BR, en, es) ([4656fc4](https://github.com/uniespacos/uniespacos/commit/4656fc410e9d6625fdfa36dd1664f993d960906e))
* **lgpd:** internacionaliza os textos novos da T-25 (pt-BR, en, es) ([1976e42](https://github.com/uniespacos/uniespacos/commit/1976e42b8ec92305264cd138a5fcb5ada163b425))
* **lgpd:** internacionaliza os textos novos de minimização e validação (pt-BR, en, es) ([930ef1c](https://github.com/uniespacos/uniespacos/commit/930ef1ce65e2a402ecd86ff5b3ad645b67f5f907))
* **lgpd:** mostra a página de erro 429 em visitas Inertia fora de local e testing ([fd40bba](https://github.com/uniespacos/uniespacos/commit/fd40bbaffee9940536c33e15b176f3a154236d80))
* **lgpd:** processa a foto de perfil sem estourar a memória (A-19) ([fc5f555](https://github.com/uniespacos/uniespacos/commit/fc5f555c82f067fc6eea71e24352614163c555e7))
* **lgpd:** reduz os payloads de página às colunas que a tela usa ([c7758f1](https://github.com/uniespacos/uniespacos/commit/c7758f1ba59836594dfabacd25645c6d548da369))
* **lgpd:** reprocessa a foto de perfil e remove EXIF e GPS antes de gravar ([cc6f3ae](https://github.com/uniespacos/uniespacos/commit/cc6f3ae3526824e49d8bd890db4a8f6423a44a07))
* **lgpd:** tira o nome de terceiros de notifications.data e da justificativa de conflito (T-24) ([4b1a5c2](https://github.com/uniespacos/uniespacos/commit/4b1a5c2f0ee0f3f6ea119d5c3707c285689ba23b))
* limita e tipa campos de texto livre de reserva e avaliação ([4a53969](https://github.com/uniespacos/uniespacos/commit/4a53969549aaa3c34a8de7682269d7e9de8383ee))
* mantém o log de qualquer exceção ao atualizar permissões de usuário ([fd2c311](https://github.com/uniespacos/uniespacos/commit/fd2c311cf926a9ecab9d5606525264ba483306a7))
* registra SQL com valores só com flag explícita em local/development ([178224e](https://github.com/uniespacos/uniespacos/commit/178224e8edc9af0a0d3084f2d067a9bce1260a4a))
* remove cabeçalhos e URL assinada do log de verificação de e-mail ([2efdede](https://github.com/uniespacos/uniespacos/commit/2efdede686524cc0ac2fe2c3bbf95f39a84640a1))
* remover URL assinada do log de login e incluir setor dos gestores no dashboard ([9afc129](https://github.com/uniespacos/uniespacos/commit/9afc129e590045f19ef09b1662224a051030e10a))
* remover URL assinada do log de login e incluir setor dos gestores no dashboard ([71cdff9](https://github.com/uniespacos/uniespacos/commit/71cdff96f32ab51f7c23e10a022a19691224631c))
* seeders de desenvolvimento só rodam em local, development e testing ([2a876cf](https://github.com/uniespacos/uniespacos/commit/2a876cf982429f56ca5bf31af8a9da7e4437ecb7))
* tira dado pessoal de logs e mensagens de erro exibidas ao usuário ([f5eb589](https://github.com/uniespacos/uniespacos/commit/f5eb58970d070ca148f1a1be0b0091b8e7618e37))


### Miscellaneous Chores

* **develop:** release 1.5.0-rc.101 ([6dcc741](https://github.com/uniespacos/uniespacos/commit/6dcc741128fa53ea869b86dc1e2a987c54282814))
* **develop:** release 1.5.0-rc.101 ([800432b](https://github.com/uniespacos/uniespacos/commit/800432b1bc02bd8c97c6c421a41d744f100dc093))
* **develop:** release 1.5.0-rc.102 ([191e347](https://github.com/uniespacos/uniespacos/commit/191e347879d2043f79c6018cfabe3091cd94016e))
* **develop:** release 1.5.0-rc.102 ([df15314](https://github.com/uniespacos/uniespacos/commit/df153149c218516fdc2da731b6cf0da430f7f0f7))
* **develop:** release 1.5.0-rc.103 ([a2b3e4d](https://github.com/uniespacos/uniespacos/commit/a2b3e4dfec901296c32d4799dd6366f24b0db805))
* **develop:** release 1.5.0-rc.103 ([542a006](https://github.com/uniespacos/uniespacos/commit/542a006ea7e2ad075fa1293c777eaaed3add6d51))
* **develop:** release 1.5.0-rc.104 ([024b616](https://github.com/uniespacos/uniespacos/commit/024b61603346c9b9240ae7323b821a599c911b7d))
* **develop:** release 1.5.0-rc.104 ([189e1ac](https://github.com/uniespacos/uniespacos/commit/189e1accb14ce3f031ef3e244060965880403519))
* **develop:** release 1.5.0-rc.105 ([470d7a4](https://github.com/uniespacos/uniespacos/commit/470d7a4d36c6d232f1932e5363c5bd905ef45dfc))
* **develop:** release 1.5.0-rc.105 ([325c9a6](https://github.com/uniespacos/uniespacos/commit/325c9a6da99fcdc9f2eebd23a7396c5cedc0e3ac))
* **develop:** release 1.5.0-rc.106 ([f3624f5](https://github.com/uniespacos/uniespacos/commit/f3624f5b3c1770d394fc23e4a6818a0cae087c77))
* **develop:** release 1.5.0-rc.106 ([0c91eed](https://github.com/uniespacos/uniespacos/commit/0c91eede4c21bb7192648718f6f79c278bb1d3f3))
* **develop:** release 1.5.0-rc.107 ([a2050d2](https://github.com/uniespacos/uniespacos/commit/a2050d25c6bb07a17d932277783eeaea09f16cd7))
* **develop:** release 1.5.0-rc.107 ([cdad821](https://github.com/uniespacos/uniespacos/commit/cdad82155043365a97e4790d9917c0dcba4f3a38))
* **develop:** release 1.5.0-rc.108 ([629bdab](https://github.com/uniespacos/uniespacos/commit/629bdabece3d40bbe963aae479ca08cff545b634))
* **develop:** release 1.5.0-rc.108 ([8bc204c](https://github.com/uniespacos/uniespacos/commit/8bc204c3deb72fc89c6da52443296ed86405a17c))
* **develop:** release 1.5.0-rc.109 ([9027acc](https://github.com/uniespacos/uniespacos/commit/9027acc1b65d7255509a4049d1770190dce14068))
* **develop:** release 1.5.0-rc.109 ([eb28f23](https://github.com/uniespacos/uniespacos/commit/eb28f2334f73dd20d27bf05069a0b9af5c857090))
* **dev:** publica Adminer e Mailpit só em 127.0.0.1 ([6024312](https://github.com/uniespacos/uniespacos/commit/6024312ef04dbf414bc8c764a9ef50e3923fbd6b))
* **docker:** tira dumps, backups, logs e uploads do contexto de build ([57888af](https://github.com/uniespacos/uniespacos/commit/57888afbd1525c82466b39532e2015e876f88d41))
* ignorar rascunhos de LGPD não aprovados e PDFs soltos em docs/ ([0bcc836](https://github.com/uniespacos/uniespacos/commit/0bcc836beec4a1f12f66e984039b115782bc2928))
* release 1.5.0 com o lote LGPD ([2e05ad1](https://github.com/uniespacos/uniespacos/commit/2e05ad1b792c780019906f950b6136f529989577))
* remover do baseline do PHPStan entradas do método getWithAgendaData removido ([3941603](https://github.com/uniespacos/uniespacos/commit/3941603ba78e02dd898fad0163a6f9044c506f08))
* sincronizar main em develop após release 1.4.4 ([f188d8d](https://github.com/uniespacos/uniespacos/commit/f188d8d4d2d664a580dd3ae5dbb6c645453f1967))
* versionar a skill lgpd-audit e instituir o backlog reativo nos agentes ([b2d41c2](https://github.com/uniespacos/uniespacos/commit/b2d41c2dac291fa4943ea1a9ed2ea7228a402e94))
* versionar a skill lgpd-audit e instituir o backlog reativo nos agentes ([f2911f9](https://github.com/uniespacos/uniespacos/commit/f2911f9ee1821888939cc6326774f58eac081065))

## [1.5.0-rc.109](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.108...v1.5.0-rc.109) (2026-11-01)


### Bug Fixes

* deixar a página de privacidade em standby, desligada por padrão ([132c703](https://github.com/uniespacos/uniespacos/commit/132c703dc553c72b712210dd3114e570cb4259da))
* deixar a página de privacidade em standby, desligada por padrão ([4775924](https://github.com/uniespacos/uniespacos/commit/477592452226ca12bcb25208b238db77401e047c))


### Miscellaneous Chores

* versionar a skill lgpd-audit e instituir o backlog reativo nos agentes ([b2d41c2](https://github.com/uniespacos/uniespacos/commit/b2d41c2dac291fa4943ea1a9ed2ea7228a402e94))
* versionar a skill lgpd-audit e instituir o backlog reativo nos agentes ([f2911f9](https://github.com/uniespacos/uniespacos/commit/f2911f9ee1821888939cc6326774f58eac081065))

## [1.5.0-rc.108](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.107...v1.5.0-rc.108) (2026-11-01)


### Bug Fixes

* remover URL assinada do log de login e incluir setor dos gestores no dashboard ([9afc129](https://github.com/uniespacos/uniespacos/commit/9afc129e590045f19ef09b1662224a051030e10a))

## [1.5.0-rc.107](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.106...v1.5.0-rc.107) (2026-11-01)


### Miscellaneous Chores

* ignorar rascunhos de LGPD não aprovados e PDFs soltos em docs/ ([0bcc836](https://github.com/uniespacos/uniespacos/commit/0bcc836beec4a1f12f66e984039b115782bc2928))

## [1.5.0-rc.106](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.105...v1.5.0-rc.106) (2026-11-01)


### Features

* **lgpd:** adequação à LGPD (minimização, anonimização, limites de taxa e página de privacidade) ([e71d5dc](https://github.com/uniespacos/uniespacos/commit/e71d5dcd090430cdc2361f539c8b01ec7aa56d2d))
* **lgpd:** adiciona links para a política de privacidade no cadastro e nos rodapés ([bff6c6c](https://github.com/uniespacos/uniespacos/commit/bff6c6cc055b1fac56fe3785e6d5a530006170ba))
* **lgpd:** adiciona página pública da política de privacidade ([436a0dd](https://github.com/uniespacos/uniespacos/commit/436a0ddb7780dc78df400d108809b99d9f09011a))
* **lgpd:** adiciona página pública de privacidade e rodapé de e-mail, e internacionaliza mensagens flash legadas ([5933e95](https://github.com/uniespacos/uniespacos/commit/5933e95149b2c2e2874c6bad20db17edf1998618))
* **lgpd:** anonimiza a conta em vez de excluir, num serviço único (T-25) ([efe4484](https://github.com/uniespacos/uniespacos/commit/efe44847c3d3e1d093f143e5362e42bcdd6c068d))
* **lgpd:** cancela reservas pendentes ao anonimizar e filtra contas anonimizadas na lista (T-25) ([ce59195](https://github.com/uniespacos/uniespacos/commit/ce59195b314d2dd00880af5cf6c60b32d43c0676))
* **lgpd:** limita taxa de cadastro, recuperação de senha, locale e broadcasting e neutraliza o "esqueci a senha" (T-29) ([e4262fd](https://github.com/uniespacos/uniespacos/commit/e4262fd0f799bf9f04dede701a1c879973b44434))


### Bug Fixes

* **lgpd:** cifra o histórico do navegador e limpa no logout e na autoexclusão ([5095aa0](https://github.com/uniespacos/uniespacos/commit/5095aa09a225b8c4bf89fe691b638e0b207aa194))
* **lgpd:** internacionaliza a mensagem de erro da foto de perfil (pt-BR, en, es) ([aff66e4](https://github.com/uniespacos/uniespacos/commit/aff66e46b685e0aec39ad73a582f7e4becc47427))
* **lgpd:** internacionaliza os prefixos "Erro ao" dos módulos institucionais e a notificação de falha na reserva ([1d53bc2](https://github.com/uniespacos/uniespacos/commit/1d53bc229aeed05207ecc73440189cbf1492c9ff))
* **lgpd:** internacionaliza os textos novos da T-24 (pt-BR, en, es) ([4656fc4](https://github.com/uniespacos/uniespacos/commit/4656fc410e9d6625fdfa36dd1664f993d960906e))
* **lgpd:** internacionaliza os textos novos da T-25 (pt-BR, en, es) ([1976e42](https://github.com/uniespacos/uniespacos/commit/1976e42b8ec92305264cd138a5fcb5ada163b425))
* **lgpd:** internacionaliza os textos novos de minimização e validação (pt-BR, en, es) ([930ef1c](https://github.com/uniespacos/uniespacos/commit/930ef1ce65e2a402ecd86ff5b3ad645b67f5f907))
* **lgpd:** mostra a página de erro 429 em visitas Inertia fora de local e testing ([fd40bba](https://github.com/uniespacos/uniespacos/commit/fd40bbaffee9940536c33e15b176f3a154236d80))
* **lgpd:** processa a foto de perfil sem estourar a memória (A-19) ([fc5f555](https://github.com/uniespacos/uniespacos/commit/fc5f555c82f067fc6eea71e24352614163c555e7))
* **lgpd:** reduz os payloads de página às colunas que a tela usa ([c7758f1](https://github.com/uniespacos/uniespacos/commit/c7758f1ba59836594dfabacd25645c6d548da369))
* **lgpd:** reprocessa a foto de perfil e remove EXIF e GPS antes de gravar ([cc6f3ae](https://github.com/uniespacos/uniespacos/commit/cc6f3ae3526824e49d8bd890db4a8f6423a44a07))
* **lgpd:** tira o nome de terceiros de notifications.data e da justificativa de conflito (T-24) ([4b1a5c2](https://github.com/uniespacos/uniespacos/commit/4b1a5c2f0ee0f3f6ea119d5c3707c285689ba23b))
* limita e tipa campos de texto livre de reserva e avaliação ([4a53969](https://github.com/uniespacos/uniespacos/commit/4a53969549aaa3c34a8de7682269d7e9de8383ee))
* mantém o log de qualquer exceção ao atualizar permissões de usuário ([fd2c311](https://github.com/uniespacos/uniespacos/commit/fd2c311cf926a9ecab9d5606525264ba483306a7))
* registra SQL com valores só com flag explícita em local/development ([178224e](https://github.com/uniespacos/uniespacos/commit/178224e8edc9af0a0d3084f2d067a9bce1260a4a))
* remove cabeçalhos e URL assinada do log de verificação de e-mail ([2efdede](https://github.com/uniespacos/uniespacos/commit/2efdede686524cc0ac2fe2c3bbf95f39a84640a1))
* seeders de desenvolvimento só rodam em local, development e testing ([2a876cf](https://github.com/uniespacos/uniespacos/commit/2a876cf982429f56ca5bf31af8a9da7e4437ecb7))
* tira dado pessoal de logs e mensagens de erro exibidas ao usuário ([f5eb589](https://github.com/uniespacos/uniespacos/commit/f5eb58970d070ca148f1a1be0b0091b8e7618e37))


### Miscellaneous Chores

* **dev:** publica Adminer e Mailpit só em 127.0.0.1 ([6024312](https://github.com/uniespacos/uniespacos/commit/6024312ef04dbf414bc8c764a9ef50e3923fbd6b))
* **docker:** tira dumps, backups, logs e uploads do contexto de build ([57888af](https://github.com/uniespacos/uniespacos/commit/57888afbd1525c82466b39532e2015e876f88d41))

## [1.5.0-rc.105](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.104...v1.5.0-rc.105) (2026-10-31)


### Features

* **frontend:** congruência de UI/UX — acessibilidade, estado vazio e anatomia de página ([6d33289](https://github.com/uniespacos/uniespacos/commit/6d33289298629ca752bc1503131456225908bace))


### Miscellaneous Chores

* remover do baseline do PHPStan entradas do método getWithAgendaData removido ([3941603](https://github.com/uniespacos/uniespacos/commit/3941603ba78e02dd898fad0163a6f9044c506f08))

## [1.5.0-rc.104](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.103...v1.5.0-rc.104) (2026-10-31)


### Features

* **frontend:** padronizar telas de cadastro e edição de instituição, unidade e espaço ([12a511f](https://github.com/uniespacos/uniespacos/commit/12a511ffda9ce73fd4d96a0ae1567d4208848a6f))


### Bug Fixes

* corrigir tela de espaço institucional e barra dupla em URL de storage ([8e6bb54](https://github.com/uniespacos/uniespacos/commit/8e6bb54fa3fedf55e669be6c01734e8748558942))
* **frontend:** corrigir títulos e layout de cadastro/edição de módulo ([5a7a7b8](https://github.com/uniespacos/uniespacos/commit/5a7a7b8f3a0045c4dc1d5e7a0d938fcf7acc4e7f))
* **frontend:** garantir título de aba e h1 coerentes em todas as telas ([cbf0ba3](https://github.com/uniespacos/uniespacos/commit/cbf0ba3aee4f43fdff4528b7f70be94eaee36eb8))
* **frontend:** impedir overflow horizontal do conteúdo com sidebar recolhida ([8d7b577](https://github.com/uniespacos/uniespacos/commit/8d7b577be6afd83922f4c6f724709ce0064f81e0))
* **frontend:** unificar montagem de URL de imagens de storage ([195cd55](https://github.com/uniespacos/uniespacos/commit/195cd55599a9739c810bcc7624e8a6f71db7dbfd))

## [1.5.0-rc.103](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.102...v1.5.0-rc.103) (2026-10-31)


### Bug Fixes

* **frontend:** ReservaCard não quebra com horários parciais do dashboard ([72b5009](https://github.com/uniespacos/uniespacos/commit/72b50093e11d388eef6e6cc4151d2d5c8477df4b))
* **frontend:** ReservaCard não quebra com horários parciais do dashboard ([4ba03ba](https://github.com/uniespacos/uniespacos/commit/4ba03bab8986c19d6145ae971cfa38530f0f8d31))

## [1.5.0-rc.102](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.101...v1.5.0-rc.102) (2026-10-31)


### Features

* **frontend:** aprimorar ergonomia e clareza dos fluxos nas telas existentes ([559e976](https://github.com/uniespacos/uniespacos/commit/559e9764afc485bbeb53325cad9d75e4a235cd21))


### Bug Fixes

* **frontend:** corrigir permissão do Avaliar, rotas relativas, rótulos e fuso horário ([2e28136](https://github.com/uniespacos/uniespacos/commit/2e281363202ead5bf63631d995ed8551bd573f1b))
* **frontend:** trocar a recorrência não sobrescreve a data inicial escolhida ([f28ad2d](https://github.com/uniespacos/uniespacos/commit/f28ad2d8bf577efa870dffe339ff7143585f9363))

## [1.5.0-rc.101](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.100...v1.5.0-rc.101) (2026-10-31)


### Miscellaneous Chores

* **main:** release 1.4.4 ([1face34](https://github.com/uniespacos/uniespacos/commit/1face349a2f3df9af1aa45bf0ebbe3f93fcdfc9a))
* **main:** release 1.4.4 ([db2b651](https://github.com/uniespacos/uniespacos/commit/db2b651029a6c4d907d7a7db93326aeff43b4a2a))
* release de produção com patches de segurança (Laravel 12.70 e dependências) ([3ef15a1](https://github.com/uniespacos/uniespacos/commit/3ef15a13984e8271de90f282473ae32e06104df9))
* sincronizar main em develop após release 1.4.4 ([f188d8d](https://github.com/uniespacos/uniespacos/commit/f188d8d4d2d664a580dd3ae5dbb6c645453f1967))

## [1.4.4](https://github.com/uniespacos/uniespacos/compare/v1.4.3...v1.4.4) (2026-10-30)


### Miscellaneous Chores

* **ci:** atualizar actions do GitHub e padronizar Node 24 e Caddy 2.11.7 no Docker ([936f164](https://github.com/uniespacos/uniespacos/commit/936f1641f4ce6613025aa70df11bf903c9994f31))
* **deps:** atualizar dependências de frontend, backend, Docker e CI/CD ([f2d935e](https://github.com/uniespacos/uniespacos/commit/f2d935e1c93e0848f69b05fb1c7406caccc4d5b9))
* **deps:** atualizar dependências do Composer dentro das majors atuais ([07e0016](https://github.com/uniespacos/uniespacos/commit/07e001685f63f4ea6c09a7b685a2fba182340119))
* **deps:** atualizar dependências npm de frontend e Vite 7 ([e5ac8f3](https://github.com/uniespacos/uniespacos/commit/e5ac8f3a8745c91f202fb3dcc5b00270ed879df9))
* **deps:** atualizar laravel/framework de 12.10.1 para ^12.70 ([fecc5ba](https://github.com/uniespacos/uniespacos/commit/fecc5bae024a19f3ef372edf19c94e10457d0b92))
* **deps:** atualizar laravel/framework de 12.10.1 para ^12.70 (S40) ([6405767](https://github.com/uniespacos/uniespacos/commit/6405767bffd57932d1685073036beeebae6e33f9))
* **deps:** atualizar pacotes composer com advisories (dompdf, excel, commonmark, guzzle) ([686880c](https://github.com/uniespacos/uniespacos/commit/686880c8675322051821afdc6d1a9ba00ddcf666))
* **deps:** atualizar psy/psysh para 0.12.24 (CVE-2026-25129) ([d4e3dd8](https://github.com/uniespacos/uniespacos/commit/d4e3dd89bbc0961c8b1f4e6b57dc647df1721b7d))
* **deps:** corrigir advisories npm (axios, qs, zod 4, vite 6.4.5 e tooling de build) ([4a58d18](https://github.com/uniespacos/uniespacos/commit/4a58d1868a4c49fc6f5106018c42f18d3f9a460b))
* **deps:** patches de segurança das dependências Composer e npm (S25) ([5cad973](https://github.com/uniespacos/uniespacos/commit/5cad973780f59c62dda94a506c36323f63499617))
* **develop:** release 1.5.0-rc.100 ([3f6e7aa](https://github.com/uniespacos/uniespacos/commit/3f6e7aa6cf290b25f638490e03aba0a025dc8c67))
* **develop:** release 1.5.0-rc.100 ([a1fb9c7](https://github.com/uniespacos/uniespacos/commit/a1fb9c79173865ce6651fe456ee3a84055ccd7ed))
* **develop:** release 1.5.0-rc.96 ([b3bc903](https://github.com/uniespacos/uniespacos/commit/b3bc9032c790977f70d799a2a31ad5917b8676ed))
* **develop:** release 1.5.0-rc.96 ([28bacbd](https://github.com/uniespacos/uniespacos/commit/28bacbd7b65d87e4096300bb69b7a372db73aa3f))
* **develop:** release 1.5.0-rc.97 ([068768c](https://github.com/uniespacos/uniespacos/commit/068768cb97e7bdbb81e2995bb63d929d1ce68867))
* **develop:** release 1.5.0-rc.97 ([af86474](https://github.com/uniespacos/uniespacos/commit/af86474defebe6452a928745b42a10997461a8f8))
* **develop:** release 1.5.0-rc.98 ([054be30](https://github.com/uniespacos/uniespacos/commit/054be30fbd08dcedaa589295bb1410a6ad44f096))
* **develop:** release 1.5.0-rc.98 ([870eca4](https://github.com/uniespacos/uniespacos/commit/870eca4c19230a06ae8eaeba1dde307501db6dab))
* **develop:** release 1.5.0-rc.99 ([d47186e](https://github.com/uniespacos/uniespacos/commit/d47186ebf6003f29c922223b03f215407e92e05a))
* **develop:** release 1.5.0-rc.99 ([6b36dd8](https://github.com/uniespacos/uniespacos/commit/6b36dd83a296d59550714740c6ba2f0daa425931))
* **docker:** ocultar versão do PHP (expose_php=Off) e fixar postgres em 16.15 ([3fdc421](https://github.com/uniespacos/uniespacos/commit/3fdc42169d57cf553545de4077f3cf0a8a96741c))
* **docker:** ocultar versão do PHP e fixar postgres em 16.15 ([f867048](https://github.com/uniespacos/uniespacos/commit/f867048f966d3c0a89085f1fbd1e6627c5ba1a41))
* release de produção com patches de segurança (Laravel 12.70 e dependências) ([3ef15a1](https://github.com/uniespacos/uniespacos/commit/3ef15a13984e8271de90f282473ae32e06104df9))
* sincronizar main em develop após release 1.4.3 ([d1e0adc](https://github.com/uniespacos/uniespacos/commit/d1e0adc12543eb70a728d33610801013909f5107))
* sincronizar main em develop após release 1.4.3 ([b699eda](https://github.com/uniespacos/uniespacos/commit/b699eda22e3ddd79cd51589402e135a6463792b5))

## [1.5.0-rc.100](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.99...v1.5.0-rc.100) (2026-10-30)


### Miscellaneous Chores

* **ci:** atualizar actions do GitHub e padronizar Node 24 e Caddy 2.11.7 no Docker ([936f164](https://github.com/uniespacos/uniespacos/commit/936f1641f4ce6613025aa70df11bf903c9994f31))
* **deps:** atualizar dependências de frontend, backend, Docker e CI/CD ([f2d935e](https://github.com/uniespacos/uniespacos/commit/f2d935e1c93e0848f69b05fb1c7406caccc4d5b9))
* **deps:** atualizar dependências do Composer dentro das majors atuais ([07e0016](https://github.com/uniespacos/uniespacos/commit/07e001685f63f4ea6c09a7b685a2fba182340119))
* **deps:** atualizar dependências npm de frontend e Vite 7 ([e5ac8f3](https://github.com/uniespacos/uniespacos/commit/e5ac8f3a8745c91f202fb3dcc5b00270ed879df9))

## [1.5.0-rc.99](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.98...v1.5.0-rc.99) (2026-10-24)


### Miscellaneous Chores

* **docker:** ocultar versão do PHP e fixar postgres em 16.15 ([f867048](https://github.com/uniespacos/uniespacos/commit/f867048f966d3c0a89085f1fbd1e6627c5ba1a41))

## [1.5.0-rc.98](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.97...v1.5.0-rc.98) (2026-10-24)


### Miscellaneous Chores

* **deps:** atualizar laravel/framework de 12.10.1 para ^12.70 (S40) ([6405767](https://github.com/uniespacos/uniespacos/commit/6405767bffd57932d1685073036beeebae6e33f9))

## [1.5.0-rc.97](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.96...v1.5.0-rc.97) (2026-10-24)


### Miscellaneous Chores

* **deps:** atualizar pacotes composer com advisories (dompdf, excel, commonmark, guzzle) ([686880c](https://github.com/uniespacos/uniespacos/commit/686880c8675322051821afdc6d1a9ba00ddcf666))
* **deps:** corrigir advisories npm (axios, qs, zod 4, vite 6.4.5 e tooling de build) ([4a58d18](https://github.com/uniespacos/uniespacos/commit/4a58d1868a4c49fc6f5106018c42f18d3f9a460b))
* **deps:** patches de segurança das dependências Composer e npm (S25) ([5cad973](https://github.com/uniespacos/uniespacos/commit/5cad973780f59c62dda94a506c36323f63499617))

## [1.5.0-rc.96](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.95...v1.5.0-rc.96) (2026-10-24)


### Bug Fixes

* **docker:** fixar PHP 8.4.27 e desativar session.upload_progress (CVEs críticos de RCE) ([9820b0c](https://github.com/uniespacos/uniespacos/commit/9820b0c398865b96225aec3b52e127b131a04307))
* **docker:** fixar PHP 8.4.27 e desativar session.upload_progress (CVEs críticos de RCE) ([b583aa1](https://github.com/uniespacos/uniespacos/commit/b583aa1da375ae1151fdcccce6699f7d3a3dd6c8))


### Miscellaneous Chores

* **main:** release 1.4.3 ([fd532c0](https://github.com/uniespacos/uniespacos/commit/fd532c0eebc6e70d5b2429378ae3cf6947755466))
* **main:** release 1.4.3 ([fcedbbf](https://github.com/uniespacos/uniespacos/commit/fcedbbf5d2e20361c3df72c6dff697bae1d6920d))
* sincronizar main em develop após release 1.4.3 ([d1e0adc](https://github.com/uniespacos/uniespacos/commit/d1e0adc12543eb70a728d33610801013909f5107))
* sincronizar main em develop após release 1.4.3 ([b699eda](https://github.com/uniespacos/uniespacos/commit/b699eda22e3ddd79cd51589402e135a6463792b5))

## [1.4.3](https://github.com/uniespacos/uniespacos/compare/v1.4.2...v1.4.3) (2026-10-24)


### Bug Fixes

* **docker:** fixar PHP 8.4.27 e desativar session.upload_progress (CVEs críticos de RCE) ([9820b0c](https://github.com/uniespacos/uniespacos/commit/9820b0c398865b96225aec3b52e127b131a04307))
* **docker:** fixar PHP 8.4.27 e desativar session.upload_progress (CVEs críticos de RCE) ([b583aa1](https://github.com/uniespacos/uniespacos/commit/b583aa1da375ae1151fdcccce6699f7d3a3dd6c8))

## [1.5.0-rc.95](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.94...v1.5.0-rc.95) (2026-10-08)


### Miscellaneous Chores

* **main:** release 1.4.2 ([3d4fbbe](https://github.com/uniespacos/uniespacos/commit/3d4fbbea7d02b26c2b515f2f6451d79c3aedffd4))
* **main:** release 1.4.2 ([13fb874](https://github.com/uniespacos/uniespacos/commit/13fb874c447f875e4b2a17da855afc4f09b1235b))
* release de produção com correção de privacidade (B29) e estabilização da v1 ([7fe924c](https://github.com/uniespacos/uniespacos/commit/7fe924cacd37575e7e17b65cfcc190e67c8400bf))
* sincronizar main em develop após release 1.4.2 ([5b357ed](https://github.com/uniespacos/uniespacos/commit/5b357ed22629f6c1c2bd827b2786b1ff011d3df2))

## [1.4.2](https://github.com/uniespacos/uniespacos/compare/v1.4.1...v1.4.2) (2026-10-06)


### Bug Fixes

* adiciona retry com backoff crescente nas notificações enfileiradas ([#451](https://github.com/uniespacos/uniespacos/issues/451)) ([dd6beee](https://github.com/uniespacos/uniespacos/commit/dd6beee981f75b464a94d0fe85b0ec931bd871d5))
* breadcrumbs via route(), rótulo de gestor via i18n e paginação sem HTML bruto ([#453](https://github.com/uniespacos/uniespacos/issues/453)) ([ab9598a](https://github.com/uniespacos/uniespacos/commit/ab9598a47f9c03622a76b719ce7defbc2ce6b2ea))
* contagem mensal do dashboard considera o ano corrente (E1-21) ([c29723d](https://github.com/uniespacos/uniespacos/commit/c29723d647977da621c5b736c76ba1fc091bf80a))
* corrige FK de Horario::avaliador e restringe colunas do avaliador nos eager loads ([#446](https://github.com/uniespacos/uniespacos/issues/446)) ([e1a2798](https://github.com/uniespacos/uniespacos/commit/e1a27982c6f1bfa5000aa012347dfe2667422fb5))
* e-mails de verificação e redefinição de senha em fila, com timeout SMTP (E1-23) ([645a135](https://github.com/uniespacos/uniespacos/commit/645a1357414bca020dc9f62c0abe53a3cbf29a0c))
* estabilização da Onda 1 (avaliador na auto-aprovação, dashboard, e-mails de auth em fila, Echo, testes e código morto) ([b3f5c68](https://github.com/uniespacos/uniespacos/commit/b3f5c686fa6b8b3fbb1bb9efad1dfa914f692fda))
* grava o avaliador nos horários auto-aprovados (E1-40) ([5c849e3](https://github.com/uniespacos/uniespacos/commit/5c849e351046ffbb94d84883cdfcfca51d1ab48a))
* reconexão do Echo usa connection.state do pusher-js (B46) ([5bdc3f0](https://github.com/uniespacos/uniespacos/commit/5bdc3f0ba9cc8e984986da8ef3a29cfadafd3de3))
* restringe dados pessoais de terceiros na agenda do espaço ([#438](https://github.com/uniespacos/uniespacos/issues/438)) ([9b8f11c](https://github.com/uniespacos/uniespacos/commit/9b8f11ca923cd5df9679251b30abfada7064119c))
* restringe indeferimento por conflito às agendas do gestor no escopo recurring ([#444](https://github.com/uniespacos/uniespacos/issues/444)) ([52413b2](https://github.com/uniespacos/uniespacos/commit/52413b2e5f169604fd69f477d2d606d7a37356d6))
* **tests:** fixa fuso e congela relógio nos testes de frontend ([#441](https://github.com/uniespacos/uniespacos/issues/441)) ([c07f28d](https://github.com/uniespacos/uniespacos/commit/c07f28d611a8ac84c05edf208bb3cf8a22c9bd09))
* **tests:** linha de base verde no backend (E0-01..E0-04) ([#439](https://github.com/uniespacos/uniespacos/issues/439)) ([c7b5f46](https://github.com/uniespacos/uniespacos/commit/c7b5f46b65ab24c35edd0ebc497ca7acba5b522c))
* valida status da avaliação com lista fechada e remove rotas show que davam 500 ([#448](https://github.com/uniespacos/uniespacos/issues/448)) ([a0b12aa](https://github.com/uniespacos/uniespacos/commit/a0b12aa868c9910d37388aed3964769ca87eb502))


### Miscellaneous Chores

* **develop:** release 1.5.0-rc.84 ([#437](https://github.com/uniespacos/uniespacos/issues/437)) ([7c68770](https://github.com/uniespacos/uniespacos/commit/7c68770e29422307e48aa1a31b4a8468546ddeea))
* **develop:** release 1.5.0-rc.85 ([#440](https://github.com/uniespacos/uniespacos/issues/440)) ([6d32ce7](https://github.com/uniespacos/uniespacos/commit/6d32ce73ca7e0e811eaf5a24ee19026ccedb9514))
* **develop:** release 1.5.0-rc.86 ([#442](https://github.com/uniespacos/uniespacos/issues/442)) ([11a3edd](https://github.com/uniespacos/uniespacos/commit/11a3edd2c3a26ee8f924e7fb1819434254e7743f))
* **develop:** release 1.5.0-rc.87 ([#445](https://github.com/uniespacos/uniespacos/issues/445)) ([779d1e2](https://github.com/uniespacos/uniespacos/commit/779d1e22e42b392a0c72121b516aee8c7d588926))
* **develop:** release 1.5.0-rc.88 ([#447](https://github.com/uniespacos/uniespacos/issues/447)) ([5999fee](https://github.com/uniespacos/uniespacos/commit/5999fee7381114b41d781fcb18ab60f2e24a49c0))
* **develop:** release 1.5.0-rc.89 ([#449](https://github.com/uniespacos/uniespacos/issues/449)) ([8b01806](https://github.com/uniespacos/uniespacos/commit/8b01806afea1fa5625bbe0b24f5c84c7dc97fd7b))
* **develop:** release 1.5.0-rc.90 ([#452](https://github.com/uniespacos/uniespacos/issues/452)) ([b602a68](https://github.com/uniespacos/uniespacos/commit/b602a68f343aa45a6640275d2389cf3fa7cdffcc))
* **develop:** release 1.5.0-rc.91 ([#454](https://github.com/uniespacos/uniespacos/issues/454)) ([5ef9e79](https://github.com/uniespacos/uniespacos/commit/5ef9e79a2a35fdb7ed6ccd504e1f57dd78c572f6))
* **develop:** release 1.5.0-rc.92 ([db6b5fc](https://github.com/uniespacos/uniespacos/commit/db6b5fcdd439a63f8552bfb276cec333e2ee6aa1))
* **develop:** release 1.5.0-rc.92 ([#456](https://github.com/uniespacos/uniespacos/issues/456)) ([75da1a7](https://github.com/uniespacos/uniespacos/commit/75da1a76ebc32f5cdff142a6ec746723341dc6fd))
* **develop:** release 1.5.0-rc.93 ([e03df6f](https://github.com/uniespacos/uniespacos/commit/e03df6fb8d671962356a0faf58e013edc1b8a329))
* **develop:** release 1.5.0-rc.93 ([2dadc22](https://github.com/uniespacos/uniespacos/commit/2dadc22b227593e3a20d08249585d0cd87840e40))
* **develop:** release 1.5.0-rc.94 ([a7942fb](https://github.com/uniespacos/uniespacos/commit/a7942fbb09ee724af45debbfc38ce5a205e1c54d))
* **develop:** release 1.5.0-rc.94 ([2647ebf](https://github.com/uniespacos/uniespacos/commit/2647ebfb5e0192e03f9b08adbb79935e1d340aec))
* release de produção com correção de privacidade (B29) e estabilização da v1 ([7fe924c](https://github.com/uniespacos/uniespacos/commit/7fe924cacd37575e7e17b65cfcc190e67c8400bf))
* remove código morto do backend e do frontend (E1-13, E1-14) ([2bf2098](https://github.com/uniespacos/uniespacos/commit/2bf2098023f13244455562cc11f3118b4d8f4571))
* sincroniza main em develop (merge commit, releases 1.4.0 e 1.4.1) ([c1f12f7](https://github.com/uniespacos/uniespacos/commit/c1f12f7eac47155fdceeaf3576dd103cdb2a6d1a))
* sincronizar main em develop (merge commit) ([427fe2c](https://github.com/uniespacos/uniespacos/commit/427fe2cb02710342798a42b2d7ece0e390c11791))
* sincronizar main em develop após release 1.4.1 ([#436](https://github.com/uniespacos/uniespacos/issues/436)) ([df99829](https://github.com/uniespacos/uniespacos/commit/df998294cda1d265061d19b0e0c8d0c18ba580bd))
* sincronizar main em develop após release 1.4.1 ([#455](https://github.com/uniespacos/uniespacos/issues/455)) ([2d04f4f](https://github.com/uniespacos/uniespacos/commit/2d04f4ff34f27ce27cca189ba851b0efcc8716fe))

## [1.5.0-rc.94](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.93...v1.5.0-rc.94) (2026-10-05)


### Bug Fixes

* contagem mensal do dashboard considera o ano corrente (E1-21) ([c29723d](https://github.com/uniespacos/uniespacos/commit/c29723d647977da621c5b736c76ba1fc091bf80a))
* e-mails de verificação e redefinição de senha em fila, com timeout SMTP (E1-23) ([645a135](https://github.com/uniespacos/uniespacos/commit/645a1357414bca020dc9f62c0abe53a3cbf29a0c))
* estabilização da Onda 1 (avaliador na auto-aprovação, dashboard, e-mails de auth em fila, Echo, testes e código morto) ([b3f5c68](https://github.com/uniespacos/uniespacos/commit/b3f5c686fa6b8b3fbb1bb9efad1dfa914f692fda))
* grava o avaliador nos horários auto-aprovados (E1-40) ([5c849e3](https://github.com/uniespacos/uniespacos/commit/5c849e351046ffbb94d84883cdfcfca51d1ab48a))
* reconexão do Echo usa connection.state do pusher-js (B46) ([5bdc3f0](https://github.com/uniespacos/uniespacos/commit/5bdc3f0ba9cc8e984986da8ef3a29cfadafd3de3))


### Miscellaneous Chores

* remove código morto do backend e do frontend (E1-13, E1-14) ([2bf2098](https://github.com/uniespacos/uniespacos/commit/2bf2098023f13244455562cc11f3118b4d8f4571))

## [1.5.0-rc.93](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.92...v1.5.0-rc.93) (2026-10-05)


### Miscellaneous Chores

* sincroniza main em develop (merge commit, releases 1.4.0 e 1.4.1) ([c1f12f7](https://github.com/uniespacos/uniespacos/commit/c1f12f7eac47155fdceeaf3576dd103cdb2a6d1a))
* sincronizar main em develop (merge commit) ([427fe2c](https://github.com/uniespacos/uniespacos/commit/427fe2cb02710342798a42b2d7ece0e390c11791))

## [1.5.0-rc.92](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.91...v1.5.0-rc.92) (2026-10-05)


### Miscellaneous Chores

* sincronizar main em develop após release 1.4.1 ([#455](https://github.com/uniespacos/uniespacos/issues/455)) ([2d04f4f](https://github.com/uniespacos/uniespacos/commit/2d04f4ff34f27ce27cca189ba851b0efcc8716fe))

## [1.5.0-rc.91](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.90...v1.5.0-rc.91) (2026-10-05)


### Bug Fixes

* breadcrumbs via route(), rótulo de gestor via i18n e paginação sem HTML bruto ([#453](https://github.com/uniespacos/uniespacos/issues/453)) ([ab9598a](https://github.com/uniespacos/uniespacos/commit/ab9598a47f9c03622a76b719ce7defbc2ce6b2ea))

## [1.5.0-rc.90](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.89...v1.5.0-rc.90) (2026-10-05)


### Bug Fixes

* adiciona retry com backoff crescente nas notificações enfileiradas ([#451](https://github.com/uniespacos/uniespacos/issues/451)) ([dd6beee](https://github.com/uniespacos/uniespacos/commit/dd6beee981f75b464a94d0fe85b0ec931bd871d5))

## [1.5.0-rc.89](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.88...v1.5.0-rc.89) (2026-10-05)


### Bug Fixes

* valida status da avaliação com lista fechada e remove rotas show que davam 500 ([#448](https://github.com/uniespacos/uniespacos/issues/448)) ([a0b12aa](https://github.com/uniespacos/uniespacos/commit/a0b12aa868c9910d37388aed3964769ca87eb502))

## [1.5.0-rc.88](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.87...v1.5.0-rc.88) (2026-10-05)


### Bug Fixes

* corrige FK de Horario::avaliador e restringe colunas do avaliador nos eager loads ([#446](https://github.com/uniespacos/uniespacos/issues/446)) ([e1a2798](https://github.com/uniespacos/uniespacos/commit/e1a27982c6f1bfa5000aa012347dfe2667422fb5))

## [1.5.0-rc.87](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.86...v1.5.0-rc.87) (2026-10-05)


### Bug Fixes

* restringe indeferimento por conflito às agendas do gestor no escopo recurring ([#444](https://github.com/uniespacos/uniespacos/issues/444)) ([52413b2](https://github.com/uniespacos/uniespacos/commit/52413b2e5f169604fd69f477d2d606d7a37356d6))

## [1.5.0-rc.86](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.85...v1.5.0-rc.86) (2026-10-05)


### Bug Fixes

* **tests:** fixa fuso e congela relógio nos testes de frontend ([#441](https://github.com/uniespacos/uniespacos/issues/441)) ([c07f28d](https://github.com/uniespacos/uniespacos/commit/c07f28d611a8ac84c05edf208bb3cf8a22c9bd09))

## [1.5.0-rc.85](https://github.com/uniespacos/uniespacos/compare/v1.5.0-rc.84...v1.5.0-rc.85) (2026-10-04)


### Bug Fixes

* **tests:** linha de base verde no backend (E0-01..E0-04) ([#439](https://github.com/uniespacos/uniespacos/issues/439)) ([c7b5f46](https://github.com/uniespacos/uniespacos/commit/c7b5f46b65ab24c35edd0ebc497ca7acba5b522c))

## [1.5.0-rc.84](https://github.com/uniespacos/uniespacos/compare/v1.4.1-rc.84...v1.5.0-rc.84) (2026-10-04)


### Features

* [#106](https://github.com/uniespacos/uniespacos/issues/106) — dia da semana nos headers de turno ([#323](https://github.com/uniespacos/uniespacos/issues/323)) ([c52b4e7](https://github.com/uniespacos/uniespacos/commit/c52b4e7cc226e0edee16991c2d0251aac36a3a7b))
* acompanhamento em tempo real de reservas na agenda do espaço ([9f00dec](https://github.com/uniespacos/uniespacos/commit/9f00decc9a842b2e831c4e1440dddf0a0fb6d189))
* add agent infrastructure, project documentation, and development conventions for UniEspaços ([#333](https://github.com/uniespacos/uniespacos/issues/333)) ([aac8dbf](https://github.com/uniespacos/uniespacos/commit/aac8dbf1b1d9278ed0c70e73da2f738b13faf4f7))
* add multi-stage production Dockerfile for PHP-FPM with frontend asset build ([63e0d31](https://github.com/uniespacos/uniespacos/commit/63e0d31c4e0dc67c0dbf5ef67f8b79975b0239e6))
* add new features to main ([#251](https://github.com/uniespacos/uniespacos/issues/251)) ([80c4fee](https://github.com/uniespacos/uniespacos/commit/80c4fee8b82996a5fa08a11da5b1c7a030c043fd))
* add Portainer deployment workflow ([2a353f1](https://github.com/uniespacos/uniespacos/commit/2a353f1d0a8dd1324d4f5383fcc5c490ce502436))
* Add UniEspaços DevOps specialist skill documentation ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços DevOps specialist skill documentation ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Add UniEspaços documentation updater skill documentation ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços documentation updater skill documentation ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Add UniEspaços full-stack developer skill documentation ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços full-stack developer skill documentation ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* adicionar arquivo de ambiente ao serviço web no compose.prod.yml ([f3468bb](https://github.com/uniespacos/uniespacos/commit/f3468bb47ad6305bab48471d526a2d0134b91dfb))
* adicionar configuração de ambiente e workflows para construção e publicação de imagens Docker ([0397b49](https://github.com/uniespacos/uniespacos/commit/0397b496d134d87823f59446dea395986117e167))
* adicionar configuração de ambiente para Docker Compose e criar arquivo stack.env ([5e0242f](https://github.com/uniespacos/uniespacos/commit/5e0242fa42fd72ccce183191df39472602850c99))
* adicionar configuração do Xdebug e melhorar o ambiente de desenvolvimento ([86c9b15](https://github.com/uniespacos/uniespacos/commit/86c9b152355d185eb526adac72df72de040807c2))
* adicionar diretrizes de segurança para UniEspaços e melhorar responsividade do componente Agenda ([#121](https://github.com/uniespacos/uniespacos/issues/121)) ([70e4f43](https://github.com/uniespacos/uniespacos/commit/70e4f435454d3727391a80aed245ec4f95d4f980))
* adicionar documentação para a habilidade de especialista em DevOps do UniEspaços ([62117d1](https://github.com/uniespacos/uniespacos/commit/62117d10e2cda355fbf86f1e2d603c378e675ca0))
* adicionar geração de certificados SSL auto-assinados e ajustar healthcheck do PostgreSQL ([b124683](https://github.com/uniespacos/uniespacos/commit/b124683b2cd79972f591b8259c18c8242064d569))
* adicionar seção de licença ao README e incluir arquivo LICENSE ([3cbbc66](https://github.com/uniespacos/uniespacos/commit/3cbbc660023856ed44d2f37a487c2cdcc50d6d50))
* adicionar variáveis WEB_PORT e WEB_PORT_SSL ao ambiente e atualizar compose.prod.yml para usá-las ([3023360](https://github.com/uniespacos/uniespacos/commit/30233601a52ec75ae58c27f4700ea2f0b29fcb23))
* adicionar verificação de prontidão do banco de dados Postgres no pipeline CI ([ffcc503](https://github.com/uniespacos/uniespacos/commit/ffcc5034166409199dca6f7b9fd724e457dd97d0))
* adicionar verificação de saúde ao worker de fila no Docker Compose ([dc96778](https://github.com/uniespacos/uniespacos/commit/dc967784c8174dfdd603c60c738e9b9498085f76))
* adicionar worker de fila ao Docker Compose e ajustar formatação do serviço adminer ([068a4c7](https://github.com/uniespacos/uniespacos/commit/068a4c74cca0376173ededb932fdf98a981d9fe9))
* adicionar workflow de validação de configuração de produção e ajustes no Docker Compose ([18d5588](https://github.com/uniespacos/uniespacos/commit/18d55888c24efdf34baaa35505a59d2ce146501e))
* aprimorar ambiente de desenvolvimento com Docker e scripts de inicialização ([29d1d6a](https://github.com/uniespacos/uniespacos/commit/29d1d6a371c66e612dad5191dd947b6b084b1d42))
* aprimorar geração e verificação de certificados SSL no workflow de produção ([a00882a](https://github.com/uniespacos/uniespacos/commit/a00882a0fd60cf968b189e5fe011a706170b86ec))
* aprimorar verificação e geração de certificados SSL no workflow de produção ([3dd4233](https://github.com/uniespacos/uniespacos/commit/3dd42333852d0fd3229b323af1e1054e266a17d2))
* atualizar caminhos do Dockerfile para usar variável PORTAINER_PATH ([c94d311](https://github.com/uniespacos/uniespacos/commit/c94d311b752605c7449fc7cfe086f4ccbc2d9f23))
* atualizar geração de certificados SSL e ajustar healthcheck do PostgreSQL ([a875be4](https://github.com/uniespacos/uniespacos/commit/a875be432ab11856327b31dc454da8058f389110))
* **auth:** add Role model with is_system deletion guard ([d9a03ee](https://github.com/uniespacos/uniespacos/commit/d9a03ee0fd984ff4cdbdf4cfe8f93a416320e9e4))
* auto-reload da agenda para qualquer usuário (GAP-11, fase 1) ([#326](https://github.com/uniespacos/uniespacos/issues/326)) ([f9c03af](https://github.com/uniespacos/uniespacos/commit/f9c03aff9698a463619b77effac850ebb5ffa135))
* **ci:** adicionar backup de banco de dados e configuração de Nginx … ([#61](https://github.com/uniespacos/uniespacos/issues/61)) ([88000d2](https://github.com/uniespacos/uniespacos/commit/88000d2c16aafecb4daaddd5cd1a427b7b6263d4))
* **ci:** adicionar backup de banco de dados e configuração de Nginx para produção ([5b55494](https://github.com/uniespacos/uniespacos/commit/5b554944c6a9e169fe2c2331f4e2f40aab24838a))
* **ci:** adicionar instalação de dependências do Node e execução de testes frontend no workflow CI/CD ([3992f64](https://github.com/uniespacos/uniespacos/commit/3992f64c2cbc623e34928506ef709f36bbe6b960))
* **ci:** atualizar configuração do SSH para usar chave Ed25519 e adicionar verbosidade ao comando SSH ([d0806db](https://github.com/uniespacos/uniespacos/commit/d0806db730c17f428d5da9795fa8c062bf78bd99))
* **ci:** Consolidate and improve CI/CD pipeline ([d3d0164](https://github.com/uniespacos/uniespacos/commit/d3d0164577d02c034cbe24ad9e71c603e672b490))
* **db:** add migrations for spatie permissions and migrate users ([1da06d3](https://github.com/uniespacos/uniespacos/commit/1da06d345c604e35743e129e8b9c56fef50a963f))
* **deps:** adicionar ts-node como dependência de desenvolvimento ([3998f8c](https://github.com/uniespacos/uniespacos/commit/3998f8c2e60dbbbdf5c43b12bf358b1b4222b94b))
* **design:** modernização de design system, eficiência mobile e theming catppuccin ([#379](https://github.com/uniespacos/uniespacos/issues/379)) ([6543e72](https://github.com/uniespacos/uniespacos/commit/6543e7268f0579e6cb990ebb75e1d1ce9117a89a))
* despachar ValidateReservationConflictsJob ao final de UpdateReservaJob ([#313](https://github.com/uniespacos/uniespacos/issues/313)) ([2202940](https://github.com/uniespacos/uniespacos/commit/2202940a60a9707a8ff7cfbcee08229c3a1660df))
* disparar evento Reverb ao término de ValidateReservationConflictsJob ([f2d7dd0](https://github.com/uniespacos/uniespacos/commit/f2d7dd05fc7ad6d1f895dbe80814f097c07552b7))
* **docs:** add project roadmap and update documentation skills ([e5c1be5](https://github.com/uniespacos/uniespacos/commit/e5c1be55fd54d55a4cb0a6e5bcb58cea732fd7a2))
* Fase 4 - Enriquecimento de canais WebSocket e atualização em tempo real de espaços ([#338](https://github.com/uniespacos/uniespacos/issues/338)) ([197b202](https://github.com/uniespacos/uniespacos/commit/197b2022c5dbdaba35b9e71ecd7df23bcf0488c9))
* **frontend:** centralize permission constants and consume roles via Inertia ([0c1dfda](https://github.com/uniespacos/uniespacos/commit/0c1dfdaa57d34114b32bca3abd6d28eb40e71203))
* **frontend:** harmonização arquitetural e atomic design (fase 4) ([#374](https://github.com/uniespacos/uniespacos/issues/374)) ([15402fc](https://github.com/uniespacos/uniespacos/commit/15402fcc1cd1332cd7a4b27f83e6aa92ebba70d6))
* GAP-03 com validação de autorização + UX de contadores ([#302](https://github.com/uniespacos/uniespacos/issues/302)) ([61e3c9a](https://github.com/uniespacos/uniespacos/commit/61e3c9ab371cf56c59752b93f00eb27563e6f65d))
* general reports ([8d02e3b](https://github.com/uniespacos/uniespacos/commit/8d02e3b4eb427710cd558ca3ca258015cff3b4c6))
* implementar auto-reload em AvaliarReservaPage ao término de validação de conflitos ([11f5999](https://github.com/uniespacos/uniespacos/commit/11f59996d408993a625dbd94dedca799145ecc7a))
* implementar contratos tipados ssot, arquitetura de i18n e testes de sincronizacao ([#390](https://github.com/uniespacos/uniespacos/issues/390)) ([8650cb9](https://github.com/uniespacos/uniespacos/commit/8650cb9dfe1d817cce535a3f0570a2f4567c5f80))
* implementar pipeline CI/CD completo com linting, testes e deploy ([d1d4618](https://github.com/uniespacos/uniespacos/commit/d1d4618bc7508561f06c8bf0a8cd30a0069c7bea))
* implementar pipeline CI/CD completo com verificação de qualidade, testes e deploy em produção ([9ff7546](https://github.com/uniespacos/uniespacos/commit/9ff754693758b9285769c9818f3e6bf56e179d61))
* Introduce PHP Laravel skill with extensive capabilities ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Introduce PHP Laravel skill with extensive capabilities ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* modernizar telas de autenticacao com splitlayout institucional e medidor de forca de senha ([#386](https://github.com/uniespacos/uniespacos/issues/386)) ([cba4515](https://github.com/uniespacos/uniespacos/commit/cba45157b9a3237439c95be04e2703554927ed0c))
* **nginx:** atualizar configuração do Nginx para redirecionamento HTTP e melhorar segurança ([fd53533](https://github.com/uniespacos/uniespacos/commit/fd535330c71c82cabcac187dfed5d3a730ddecb7))
* **nginx:** atualizar configuração do Nginx para suporte a SSL e redirecionamento HTTP para HTTPS ([502657b](https://github.com/uniespacos/uniespacos/commit/502657bb91a6affd351da99ed214d584e7ec6e36))
* **permissions:** add reports permissions to catalog ([7501d82](https://github.com/uniespacos/uniespacos/commit/7501d82383bfab1b327f5728a95218be2b2a1c88))
* **permissions:** expand catalog with roles management permissions ([de5c4cd](https://github.com/uniespacos/uniespacos/commit/de5c4cd4c22642b789f777cee8f963770d850d8a))
* redesign completo de UX e acessibilidade nas telas de autenticação ([#419](https://github.com/uniespacos/uniespacos/issues/419)) ([8330208](https://github.com/uniespacos/uniespacos/commit/8330208138e28099a61d4fd0a151c0810021a55c))
* **refactor:** Phase 1 - Domain Removal & Presentation Setup ([8d48f8e](https://github.com/uniespacos/uniespacos/commit/8d48f8e49d2e7f1e25f5fe8b2676788ac968226f))
* **refactor:** Phase 1 - Foundation & Shared Abstractions ([132665e](https://github.com/uniespacos/uniespacos/commit/132665e303a982a81abe7f9b4d43d792434834fc))
* **refactor:** Phase 2 - Atomic UI Migration & Component Re-mapping ([a783a47](https://github.com/uniespacos/uniespacos/commit/a783a473aae75040238990b7a7c6cea84407ac0f))
* **refactor:** Phase 2 - Pilot Feature Reservas (Minhas Reservas) ([b5f46b3](https://github.com/uniespacos/uniespacos/commit/b5f46b3d1caba72a3fa8f4a2de35e25f1b4b7f95))
* **refactor:** Phase 3 - Reservas Gestor & Evaluation Screens ([97b290a](https://github.com/uniespacos/uniespacos/commit/97b290a0cd8d482156592ebbbe2ade4f462f242a))
* **refactor:** Phase 4 - Espacos & Favoritos Features ([4106135](https://github.com/uniespacos/uniespacos/commit/4106135f09f9d04efbf54d4fa0c42ecc20ce2b41))
* **refactor:** Phase 5 - Administrativo & Settings Refactoring ([5b25b05](https://github.com/uniespacos/uniespacos/commit/5b25b05077c29cf9e31a175b53913aa4d825c1b8))
* **refactor:** Phase 6 - Backend REST API Transition & Swap ([8bd4d93](https://github.com/uniespacos/uniespacos/commit/8bd4d932a0eced27e2017acca0fa9d801b9be401))
* registry singleton de canais Echo com migração de consumidores (GAP-11, Fase 3) ([8c4bb98](https://github.com/uniespacos/uniespacos/commit/8c4bb9867150626d0715163c5fda09a3262e6ab1))
* **relatorios:** add dashboard UI with charts and usable filters ([8d79c72](https://github.com/uniespacos/uniespacos/commit/8d79c722d2f1e368bf539af98cc1c12b247d9e8d))
* **relatorios:** add general reports module ([b566b19](https://github.com/uniespacos/uniespacos/commit/b566b1995bf59487003b17c9bc860d9ef8245ca6))
* **relatorios:** serve report data for on-screen exploration ([cdf70f6](https://github.com/uniespacos/uniespacos/commit/cdf70f62edb19a9dac3c57cfd1975e836168abfd))
* **reservas:** add command to clean duplicated horarios ([773df46](https://github.com/uniespacos/uniespacos/commit/773df465b059c370589f8225a66a858f72ca2f1c))
* **reservas:** add horario expansion service ([2556e23](https://github.com/uniespacos/uniespacos/commit/2556e23a4236fff74ba660dc744a762ce4d85d2a))
* **reservas:** forbid duplicated horarios at the database level ([aed5d72](https://github.com/uniespacos/uniespacos/commit/aed5d72617d8062260f4e64d52c118366cdd288c))
* **reservas:** forbid duplicated horarios at the database level ([c61b108](https://github.com/uniespacos/uniespacos/commit/c61b108b562822e12549880ca2e0a9f96993aa0a))
* **roles-ui:** add roles management page and direct permissions tab ([439f4ee](https://github.com/uniespacos/uniespacos/commit/439f4ee87462c365dbcce8db92e6c2f9a0219d47))
* **roles:** add backend layers for granular role and permission CRUD ([14a412d](https://github.com/uniespacos/uniespacos/commit/14a412da0e41762f59a16a6014bd7137d75b5856))
* **sidebar:** add unit tests for sidebar and fix cookie handling in tests ([5709191](https://github.com/uniespacos/uniespacos/commit/570919116a30fe42b01a893f2a6a77a9e5b6c902))
* **ssl:** adicionar suporte a variáveis de ambiente para caminhos de certificados SSL ([fc4e934](https://github.com/uniespacos/uniespacos/commit/fc4e9343aaef30b3b710a7c2c4455d858286b300))
* tornar fluxo do usuário comum mais direto até a reserva ([#276](https://github.com/uniespacos/uniespacos/issues/276)) ([7da06da](https://github.com/uniespacos/uniespacos/commit/7da06da6e46f981d7f6d5f795ed4e8d475345444))


### Bug Fixes

* **#255:** recalcular data_inicial/data_final no escopo single ([fa758ae](https://github.com/uniespacos/uniespacos/commit/fa758ae39539fb4c112786da33e42cca877f78d9))
* adiciona declare(strict_types=1) na migration de revogação de permissão ([#347](https://github.com/uniespacos/uniespacos/issues/347)) ([f234e23](https://github.com/uniespacos/uniespacos/commit/f234e2360c343a0449baa1f951b20494d7290127))
* adicionar suporte a pull requests nos workflows de CI/CD ([2bec595](https://github.com/uniespacos/uniespacos/commit/2bec5957ef45e813c674cceb714d087bd0c97657))
* admin não gerencia mais reservas de terceiros (cancelamento) ([#344](https://github.com/uniespacos/uniespacos/issues/344)) ([a6c69df](https://github.com/uniespacos/uniespacos/commit/a6c69df0fb80d8a40fa306339562cd199dc66de4))
* **agentes:** corrigir estrutura de i18n ficticia e ambiguidade de PR em planner/frontend/master ([#395](https://github.com/uniespacos/uniespacos/issues/395)) ([f5b8fce](https://github.com/uniespacos/uniespacos/commit/f5b8fce28729ce6f73fcef66008d23b4915ff418))
* ajustando identidade visual e correções de performace ([#268](https://github.com/uniespacos/uniespacos/issues/268)) ([1b11e12](https://github.com/uniespacos/uniespacos/commit/1b11e12b89dfac2ff2f2eae635618371fd7b19d3))
* ajustar caminhos de certificados e habilitar tags semver ([#219](https://github.com/uniespacos/uniespacos/issues/219)) ([1764be5](https://github.com/uniespacos/uniespacos/commit/1764be5087d885ba2f3ac0e74f8c12c6f8badc08))
* ajustar comandos do Docker Compose para não reconstruir imagens desnecessariamente ([2e57474](https://github.com/uniespacos/uniespacos/commit/2e57474d2de0ef6099ffcac7bc53660c118f5e4a))
* ajustar formatação e espaçamento em workflows do GitHub ([5f34f9f](https://github.com/uniespacos/uniespacos/commit/5f34f9f468d01ec1e69f10f8b1468c9a5a5a98a6))
* ajustar validação e formatação do telefone no registro de usuário ([#116](https://github.com/uniespacos/uniespacos/issues/116)) ([f2c1f42](https://github.com/uniespacos/uniespacos/commit/f2c1f42b18858c8f64452f25124fc905e1dfc3a6))
* ajustar variáveis de ambiente no stack.env para correspondência com .env ([31e67ee](https://github.com/uniespacos/uniespacos/commit/31e67eef0b433e0bd80407bc64e3c53d52965686))
* atualizar a versão do PHP para 8.4 e otimizar a cópia de arquivos no Dockerfile ([2558ff6](https://github.com/uniespacos/uniespacos/commit/2558ff6eb8496fdb232c867d64da2a65247dfb37))
* atualizar arquivos de ambiente para stack.env em serviços no Docker Compose ([5e5971a](https://github.com/uniespacos/uniespacos/commit/5e5971aac874c95921dca609089af9457dd7e99c))
* atualizar configuração de envio de e-mails para SMTP ([3a7dee2](https://github.com/uniespacos/uniespacos/commit/3a7dee2cbf43176e09c3dc05cd702d77ded6dc81))
* atualizar textos e rotas para a funcionalidade de redefinição de… ([#161](https://github.com/uniespacos/uniespacos/issues/161)) ([704eb6a](https://github.com/uniespacos/uniespacos/commit/704eb6a25e2986c245de52dae1baa9bf9fea899e))
* auditoria no codigo e padroes arquiteturais ([#359](https://github.com/uniespacos/uniespacos/issues/359)) ([7ecd6f7](https://github.com/uniespacos/uniespacos/commit/7ecd6f72f077ab8d263e94ad35e1f1b6da5ba214))
* autorizacao em roles, try-catch em notificacoes e correcao de estado no seletor de instituicao ([#365](https://github.com/uniespacos/uniespacos/issues/365)) ([171f5f7](https://github.com/uniespacos/uniespacos/commit/171f5f7d7aa4604882d5d8f6e89681301ee6049d))
* browser tab title not updating correctly ([#110](https://github.com/uniespacos/uniespacos/issues/110)) ([#115](https://github.com/uniespacos/uniespacos/issues/115)) ([7fddcca](https://github.com/uniespacos/uniespacos/commit/7fddcca880bc302aef8483eaa56f7c585c687acc))
* **ci:** adicionar condição para execução do job de build e push apenas em eventos de push ([f54c889](https://github.com/uniespacos/uniespacos/commit/f54c889278c6ce5057e5e4b15f7d4bc5dde784dd))
* **ci:** Adicionar etapa para corrigir permissões e ajustar variáveis de ambiente no docker-compose ([f3a0f2e](https://github.com/uniespacos/uniespacos/commit/f3a0f2e05675d8e7728b3b185f20c9e5cead038f))
* **ci:** adicionar instalação e configuração do cloudflared para proxy SSH no deploy ([3aa5e6b](https://github.com/uniespacos/uniespacos/commit/3aa5e6b54d25f02da24f02b5b0d9883f3d87ee50))
* **ci:** ajustar configuração do SSH para usar variáveis de ambiente com cloudflared ([504ce27](https://github.com/uniespacos/uniespacos/commit/504ce277d9e0e99b2dd9783a6a1c321d8de8831d))
* **ci:** Ajustar permissões de usuário para instalação de dependências PHP no workflow ([dd174bf](https://github.com/uniespacos/uniespacos/commit/dd174bfda7f3e6050df8043cd821735354a76e68))
* **ci:** atualizar chave APP_KEY e ajustar estrutura do diretório de build no workflow CI/CD ([53ed3d5](https://github.com/uniespacos/uniespacos/commit/53ed3d571b22440ad578ace147311548ece2ab8b))
* **ci:** Atualizar comando de correção de permissões para incluir diretório vendor ([eb73265](https://github.com/uniespacos/uniespacos/commit/eb7326564c9f6b9eda06140bd6e868408b91927a))
* **ci:** corrigir comando de execução de testes para usar bash e configurar NVM ([a447d98](https://github.com/uniespacos/uniespacos/commit/a447d98bffd268b536ecd665c1f1c4ed4e56b6a1))
* **ci:** corrigir tipagem e podar supressoes de eslint para cicd staging ([#381](https://github.com/uniespacos/uniespacos/issues/381)) ([ffb522e](https://github.com/uniespacos/uniespacos/commit/ffb522ec8a8edc64f4522dc21e3cefea9c6cf010))
* **ci:** create and migrate the dedicated test database ([cd4a467](https://github.com/uniespacos/uniespacos/commit/cd4a467ea40f8222ffa4d63f866e84eebad002ab))
* **ci:** criar e definir permissões para diretórios graváveis no workflow de testes ([f459272](https://github.com/uniespacos/uniespacos/commit/f459272042d254ef76710caa3bfe68898053c167))
* **ci:** Ensure workspace is ready before composer install and correct ci.yml structure ([d93e20f](https://github.com/uniespacos/uniespacos/commit/d93e20f5e27417241e69697956978ed71ddba9dc))
* **ci:** expor UID e GID no workflow de testes para garantir permissões corretas ([859324a](https://github.com/uniespacos/uniespacos/commit/859324a3f72601d523fbe723d7e1ce4870954c26))
* **ci:** Improve workspace readiness check with timeout and health status verification ([0bc1223](https://github.com/uniespacos/uniespacos/commit/0bc12234ea2f5daed6e14b4e3fa844ee04f4e5db))
* **ci:** incluir globais de node e jest para __mocks__ no eslint.config.js ([#383](https://github.com/uniespacos/uniespacos/issues/383)) ([b5eb0b5](https://github.com/uniespacos/uniespacos/commit/b5eb0b5f7cdc7d4579b0ec3aca40f285b4692546))
* **ci:** mover variáveis de ambiente para a seção correta no job de deploy para staging ([c170ff8](https://github.com/uniespacos/uniespacos/commit/c170ff83e5fb296711c88a11878a1c8e0bd9eaaa))
* **ci:** refatorar etapas de configuração e teste no workflow CI/CD para melhorar a legibilidade e a manutenção ([9a5cf91](https://github.com/uniespacos/uniespacos/commit/9a5cf917b670023b28ff17cf67aaeeb2a7f98229))
* **ci:** remover espaços em branco desnecessários e ajustar formatação no workflow CI/CD ([59baffc](https://github.com/uniespacos/uniespacos/commit/59baffc7ad44df98212ab4311bbc650d7241b95b))
* **ci:** remover etapas de formatação e depuração do container, mantendo a correção de permissões ([69117ac](https://github.com/uniespacos/uniespacos/commit/69117ac337fc2138c5662314a3d34753bbd8396a))
* **ci:** Reorganizar etapa de correção de permissões para garantir execução correta no workflow ([921c379](https://github.com/uniespacos/uniespacos/commit/921c37929b3939b451cd1e78024bf24e61b8ac6d))
* **ci:** Restructure CI/CD for production with Caddy configuration and deploy scripts ([#215](https://github.com/uniespacos/uniespacos/issues/215)) ([d1e44c7](https://github.com/uniespacos/uniespacos/commit/d1e44c71dc1c74b6eb48d3eb0e1b1a63e9775f83))
* **ci:** Restructure CI/CD for production with Caddy configuration and scripts ([#217](https://github.com/uniespacos/uniespacos/issues/217)) ([d07a85e](https://github.com/uniespacos/uniespacos/commit/d07a85e6fa12cccb4008210a11cfff12c6a780ed))
* **ci:** Separate build and startup steps for services and add debug logs ([8ee21c7](https://github.com/uniespacos/uniespacos/commit/8ee21c7b420b1b2647adba72fa05b96625500957))
* **ci:** Set permissions for workspace directory in CI workflow ([e3ad8fd](https://github.com/uniespacos/uniespacos/commit/e3ad8fddd4a3ef8356ab187b8447bc7a8fba918a))
* **ci:** Set write permissions for Laravel directories in CI workflow ([5d3e34f](https://github.com/uniespacos/uniespacos/commit/5d3e34fcb5df7f8581027f76228e25aa17f37983))
* **ci:** skip TelescopeServiceProvider when telescope package is absent ([accf075](https://github.com/uniespacos/uniespacos/commit/accf075c5bf5a1de2a03bfa8a45f17c878536aa4))
* **ci:** skip TelescopeServiceProvider when telescope package is absent ([af903ab](https://github.com/uniespacos/uniespacos/commit/af903ab00d29ac45e5f1a03d5cc5e0bcc2eba109))
* **ci:** trigger staging pipeline only on staging tags ([cbc4e0c](https://github.com/uniespacos/uniespacos/commit/cbc4e0c8086c8480d1bfd23a8c001e06008fb4a8))
* **ci:** use cloudflared-recognized env vars for Access service token auth ([c4288b9](https://github.com/uniespacos/uniespacos/commit/c4288b90cc4a354cd641a073ed1abaeeb52202bf))
* **ci:** use cloudflared-recognized env vars for Access service token auth ([7c20b8e](https://github.com/uniespacos/uniespacos/commit/7c20b8ea9bd23c5ec17129f30f5c1a3e2ea5720b))
* **ci:** use prerelease versioning strategy for staging releases ([70224b7](https://github.com/uniespacos/uniespacos/commit/70224b76ff8a1c68b56aa839946b0d761675da46))
* consolida melhorias pendentes das fases 00-05 (frontend) ([#401](https://github.com/uniespacos/uniespacos/issues/401)) ([d3749a7](https://github.com/uniespacos/uniespacos/commit/d3749a750c70ce62ff24422dd93ea4bf7af043a8))
* consolidar 6 fases do plano de qualidade e conformidade (2026-09-01) ([#422](https://github.com/uniespacos/uniespacos/issues/422)) ([d6fd3a6](https://github.com/uniespacos/uniespacos/commit/d6fd3a67f49edaf44a390c26ad89030367e21a7a))
* **container:** bind all repository interfaces in AppServiceProvider ([042096a](https://github.com/uniespacos/uniespacos/commit/042096a9c1dab32d8a892a3733dbfa51b8df017c))
* **container:** bind all repository interfaces in AppServiceProvider ([cb88e04](https://github.com/uniespacos/uniespacos/commit/cb88e04fadfcb351f2f5d858ee754d4040a963ab))
* corrige drawer mobile e reusa card canônico de reserva no dashboard ([#415](https://github.com/uniespacos/uniespacos/issues/415)) ([8f6c7d5](https://github.com/uniespacos/uniespacos/commit/8f6c7d5fa634f2279ab845229f1e3560db5fdff3))
* corrige estilo de código no UpdateReservaJob (Pint) ([fe74b12](https://github.com/uniespacos/uniespacos/commit/fe74b121137166fcda6a41cede75b4eff2d3f8bd))
* corrigindo ordem de gestores turno ([#258](https://github.com/uniespacos/uniespacos/issues/258)) ([4374bcd](https://github.com/uniespacos/uniespacos/commit/4374bcdafb88fd4802d83dc53d09cd3df8a1b2d7))
* corrigir a formatação do bloco de código no README.md ([fb45fdf](https://github.com/uniespacos/uniespacos/commit/fb45fdfa67adcdce6842c3d3e20798e36b19e338))
* corrigir branches em workflows para usar 'development' ao invés de 'develop' e remover push desnecessário no deploy ([c004b76](https://github.com/uniespacos/uniespacos/commit/c004b76a5f149ed25b93493a226706e35fbf4e3d))
* corrigir caminhos do Dockerfile para caminhos relativos no compose.prod.yml ([8bbc815](https://github.com/uniespacos/uniespacos/commit/8bbc8157f224244144709db7fd96b0a99493e03e))
* corrigir configuração do workflow de validação de produção e ajustar variáveis de ambiente ([2a1d55d](https://github.com/uniespacos/uniespacos/commit/2a1d55d763153910f8161f94c30824f3d932d97c))
* corrigir cópia do arquivo .env para o ambiente de CI ([260a98e](https://github.com/uniespacos/uniespacos/commit/260a98e7386f7d7824dee52a22ef63b46795dec8))
* corrigir crash de tooltip com labels dinâmicos em gráficos de relatório ([#424](https://github.com/uniespacos/uniespacos/issues/424)) ([178a043](https://github.com/uniespacos/uniespacos/commit/178a04372631264a0c4ca19b9ebaa0190bfbe3c1))
* corrigir criação do arquivo .env para o ambiente de CI e ajustar variáveis críticas ([9b34863](https://github.com/uniespacos/uniespacos/commit/9b34863483f13058fa74dbf6b536ef8a0fc317ef))
* corrigir erros ESLint no teste e componentes React ([#309](https://github.com/uniespacos/uniespacos/issues/309)) ([e6b64ff](https://github.com/uniespacos/uniespacos/commit/e6b64ff751e4b767e033fa1a7dba2316127fb87c))
* corrigir eslint-suppressions.json órfão que quebrava o CI/CD Staging ([#291](https://github.com/uniespacos/uniespacos/issues/291)) ([f6293db](https://github.com/uniespacos/uniespacos/commit/f6293db67dc7d689dd0a0e7e24f550637f9d8254))
* corrigir nome do container de app no health check do script de deploy ([a909c22](https://github.com/uniespacos/uniespacos/commit/a909c2268187d25ec6d6eae7b6f2adc29e9cc2f8))
* corrigir testes com datas fixas que venceram ([3b7dc13](https://github.com/uniespacos/uniespacos/commit/3b7dc1318487eec4c3d9131c78c2bd0bc6a39840))
* corrigir testes com datas fixas que venceram ([3acca62](https://github.com/uniespacos/uniespacos/commit/3acca6205d1e581b2a201d27237c6e74f0ab0952))
* corrigir variáveis de autenticação no template de implantação do Portainer ([2cacbb5](https://github.com/uniespacos/uniespacos/commit/2cacbb531476eb78840624872a43128a2d2d484d))
* débitos técnicos de setembro/2026 (broadcast, reservas, phpstan, limpeza) ([#432](https://github.com/uniespacos/uniespacos/issues/432)) ([660042a](https://github.com/uniespacos/uniespacos/commit/660042a8961f55ea7bf1a9b63df927fa20445b15))
* **docker:** correct default GHCR image path in compose.prod.yml ([ff32751](https://github.com/uniespacos/uniespacos/commit/ff32751b4b4e069293548fa9433292b6703f1bec))
* **docker:** correct default GHCR image path in compose.prod.yml ([7bef57d](https://github.com/uniespacos/uniespacos/commit/7bef57d51d14577a6966eb13cc6562ea8a005b7c))
* **docker:** give staging its own cert-free Caddy config ([3e8b169](https://github.com/uniespacos/uniespacos/commit/3e8b169648893190c3ee9641a336713796dd97a7))
* **docker:** give staging its own cert-free Caddy config ([8369e63](https://github.com/uniespacos/uniespacos/commit/8369e634c7c69719d0b90bb8f65cf18923d907c7))
* **docker:** publish staging web port to match Cloudflare Tunnel target ([4431289](https://github.com/uniespacos/uniespacos/commit/443128983e1da43c0ab772952948d3cb879d5156))
* **docker:** publish staging web port to match Cloudflare Tunnel target ([b7219c6](https://github.com/uniespacos/uniespacos/commit/b7219c64fa9f4872cbd66110d027ed57bd2e42b3))
* **echo:** parametrizar tipos e eliminar suppressões de eslint ([#341](https://github.com/uniespacos/uniespacos/issues/341)) ([4ac7692](https://github.com/uniespacos/uniespacos/commit/4ac7692216b984c1e8ab8047169ba40e405bc6ce))
* ensure staging deployment uses development image tag ([#65](https://github.com/uniespacos/uniespacos/issues/65)) ([71827f5](https://github.com/uniespacos/uniespacos/commit/71827f540a3194c013d82c48a6210452f813dc74))
* escopa contagens de Horario por agenda em ReservaConcorrenciaTest ([#408](https://github.com/uniespacos/uniespacos/issues/408)) ([808c210](https://github.com/uniespacos/uniespacos/commit/808c2104fd012056957c3f34867f4b5339aa5e67))
* excluir arquivos de teste do glob de páginas do Vite ([#357](https://github.com/uniespacos/uniespacos/issues/357)) ([c617533](https://github.com/uniespacos/uniespacos/commit/c617533b60684ff450e2f9e4f2f8a0881da86020))
* exibir modulo e andar na listagem de reservas ([#261](https://github.com/uniespacos/uniespacos/issues/261)) ([4cd67ea](https://github.com/uniespacos/uniespacos/commit/4cd67ea613dc4f11053dad8d85f62c78bfff4c7b)), closes [#105](https://github.com/uniespacos/uniespacos/issues/105)
* expansao dupla recorrencia ([13c42f3](https://github.com/uniespacos/uniespacos/commit/13c42f31c145e828e0a911abb214f45dfdbb3804))
* fase 2 da auditoria de codigo ([#361](https://github.com/uniespacos/uniespacos/issues/361)) ([5d4e08f](https://github.com/uniespacos/uniespacos/commit/5d4e08f09bb9c828a11264f295c620f51de8b956))
* gerar e-mail com entropia real em UserFactory para evitar colisão entre testes ([#328](https://github.com/uniespacos/uniespacos/issues/328)) ([cca81aa](https://github.com/uniespacos/uniespacos/commit/cca81aa5981bfa86073d56f816a9a8be3dfef711))
* horários no calendário mobile de avaliação + redesign de UX ([#414](https://github.com/uniespacos/uniespacos/issues/414)) ([caa87af](https://github.com/uniespacos/uniespacos/commit/caa87af64c449353b69aad9cce9c6f5b7c58ae4d))
* impedir ressurreição de reserva arquivada em avaliação ([#265](https://github.com/uniespacos/uniespacos/issues/265)) ([#299](https://github.com/uniespacos/uniespacos/issues/299)) ([5161d2b](https://github.com/uniespacos/uniespacos/commit/5161d2bcc3eac1d7a5a94c2452967d184dba8b64))
* Import useCallback hook ([#114](https://github.com/uniespacos/uniespacos/issues/114)) ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* improve type safety in calendar-slot-cell with explicit boolean comparisons ([#353](https://github.com/uniespacos/uniespacos/issues/353)) ([c9ddf2a](https://github.com/uniespacos/uniespacos/commit/c9ddf2a01802154987e86f9bdcd7fc8ff80fa572))
* improve type safety in calendar-slot-cell with explicit boolean comparisons ([#355](https://github.com/uniespacos/uniespacos/issues/355)) ([27a5cbc](https://github.com/uniespacos/uniespacos/commit/27a5cbcbaa877033f5d2ad07a6f6e7261c061382))
* integridade arquitetural no backend, payload sob demanda de setores e adocao de enums ([#367](https://github.com/uniespacos/uniespacos/issues/367)) ([41702c7](https://github.com/uniespacos/uniespacos/commit/41702c7e6fc4218794a803f42ebf4b7b96a5b825))
* issue semana reserva notificacao ([#256](https://github.com/uniespacos/uniespacos/issues/256)) ([3b62a3e](https://github.com/uniespacos/uniespacos/commit/3b62a3e54de4bca11623dc54b0cd0c5db1b9adab))
* **lint:** ajustar quebra de linha com pint em InstitucionalRelatoriosTest ([#388](https://github.com/uniespacos/uniespacos/issues/388)) ([a11737d](https://github.com/uniespacos/uniespacos/commit/a11737d2edcd8c26ce65fffb22db2a05b193117b))
* melhora contraste e clareza dos slots de horário no calendário ([#349](https://github.com/uniespacos/uniespacos/issues/349)) ([0053c48](https://github.com/uniespacos/uniespacos/commit/0053c48a2e1b454138081034410f05e49f4b1812))
* melhorias de usabilidade e responsividade mobile ([#412](https://github.com/uniespacos/uniespacos/issues/412)) ([36dd2b6](https://github.com/uniespacos/uniespacos/commit/36dd2b633d1040adb078b1eac3ac57c434ad4708))
* modal branco ao criar reserva e calendário sem atualização em tempo real ([#307](https://github.com/uniespacos/uniespacos/issues/307)) ([9058b73](https://github.com/uniespacos/uniespacos/commit/9058b737cde9a47beb0b9508d9df1795fe3cf4f4))
* otimizar a geração de arquivos .env e stack.env no workflow de validação de produção ([da2aa3e](https://github.com/uniespacos/uniespacos/commit/da2aa3ea1059ef5da56dfcd6e4d340eec538d5f1))
* otimizar Gerenciar Usuarios, corrigir N+1 de favoritos e mapear nome do andar ([#270](https://github.com/uniespacos/uniespacos/issues/270)) ([238cf75](https://github.com/uniespacos/uniespacos/commit/238cf75ccdf9741d45e317f4526e0db67e018b0f))
* padronizacao no frontend, atomic design, tokens semanticos e busca debounced ([#369](https://github.com/uniespacos/uniespacos/issues/369)) ([9d19d8e](https://github.com/uniespacos/uniespacos/commit/9d19d8ecf13258736896d4ae6a0eb2b1157f19b4))
* padronizar arquitetura frontend e unificar filtro de espacos ([#273](https://github.com/uniespacos/uniespacos/issues/273)) ([aecbb0e](https://github.com/uniespacos/uniespacos/commit/aecbb0ecf0e30c0ab5c5023bff69d226226d982b))
* padronizar envelope de erro JSON e logging da aplicacao ([#263](https://github.com/uniespacos/uniespacos/issues/263)) ([a504887](https://github.com/uniespacos/uniespacos/commit/a504887ac0c60fa6aaffbe31a6aaba1eee49fba0))
* rebalancear hierarquia visual de ações destrutivas (Fases 1+2) ([#399](https://github.com/uniespacos/uniespacos/issues/399)) ([cf7b7b7](https://github.com/uniespacos/uniespacos/commit/cf7b7b769fd94eb091fd9622cb4041289e249153))
* recolher filtros avançados da busca de espaços no mobile ([#280](https://github.com/uniespacos/uniespacos/issues/280)) ([3e2649a](https://github.com/uniespacos/uniespacos/commit/3e2649a2faaa864bfd08560ca88c24206e86bb17))
* reestiliza tela de login com logo oficial e tema light como padrão ([#417](https://github.com/uniespacos/uniespacos/issues/417)) ([d9fe992](https://github.com/uniespacos/uniespacos/commit/d9fe992ae08e2689b2212a2e155998bbcd314281))
* reforca validacao de conflitos, lock de concorrencia e datas em reservas ([#406](https://github.com/uniespacos/uniespacos/issues/406)) ([96f8dc1](https://github.com/uniespacos/uniespacos/commit/96f8dc1c742b2abcd1d0f1ec612de1411d4f108f))
* **relatorios:** base occupancy rate on distinct slots ([4a11285](https://github.com/uniespacos/uniespacos/commit/4a11285803b88c2e4e58bd21174218c93648983b))
* remove gap 01 obsolete ([#318](https://github.com/uniespacos/uniespacos/issues/318)) ([b7404ab](https://github.com/uniespacos/uniespacos/commit/b7404abe9b17635902b0fe533b218475f8dfcd67))
* remover a propriedade "peer" de várias dependências no package-lock.json ([6ff4527](https://github.com/uniespacos/uniespacos/commit/6ff452739c8f831d05600421b7a55216e7863aaa))
* remover cards de status de reservas do dashboard do usuário comum ([#278](https://github.com/uniespacos/uniespacos/issues/278)) ([678eb12](https://github.com/uniespacos/uniespacos/commit/678eb123ed2b6bf957642b5f1c858c35e5cea453))
* remover hook obsoleto useReservationValidation de AvaliarReservaPage ([#316](https://github.com/uniespacos/uniespacos/issues/316)) ([f1609fa](https://github.com/uniespacos/uniespacos/commit/f1609fa6793d374cffc04c05fa33a74076b252ad))
* remover tipo não utilizado "@types/testing-library__jest-dom" do tsconfig.json ([4818d26](https://github.com/uniespacos/uniespacos/commit/4818d26e17013ea89775443650b24260bfa1f142))
* remover variáveis de porta do serviço web no compose.prod.yml ([8cb4988](https://github.com/uniespacos/uniespacos/commit/8cb4988c1161443bb43d30823581cea154536752))
* **reservas:** stop duplicating horarios when creating a reservation ([38466e3](https://github.com/uniespacos/uniespacos/commit/38466e3a988cf201407b3ddfcc4efb3f6c0a0f37))
* **reservas:** stop duplicating horarios when editing a reservation ([6647770](https://github.com/uniespacos/uniespacos/commit/6647770f795ac9c8c8ca3710e07ea3ec5ea38c38))
* **reservations:** Resolve date selection and recurrence bugs ([#113](https://github.com/uniespacos/uniespacos/issues/113)) ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Resolve test suite errors ([bcfb586](https://github.com/uniespacos/uniespacos/commit/bcfb58635c2afe45367c9c069439da629b973137))
* restringe dados pessoais de terceiros na agenda do espaço ([#438](https://github.com/uniespacos/uniespacos/issues/438)) ([9b8f11c](https://github.com/uniespacos/uniespacos/commit/9b8f11ca923cd5df9679251b30abfada7064119c))
* separar arquivamento da situacao no filtro de reservas ([#266](https://github.com/uniespacos/uniespacos/issues/266)) ([8f180f0](https://github.com/uniespacos/uniespacos/commit/8f180f07237ada5910bede80a60dbe5497c3300f)), closes [#108](https://github.com/uniespacos/uniespacos/issues/108)
* set default locale to pt-BR for Calendar component ([#97](https://github.com/uniespacos/uniespacos/issues/97)) ([73f5db5](https://github.com/uniespacos/uniespacos/commit/73f5db523c854dd39d06f212dc0230c4685b00fa))
* Setup PostgreSQL service for CI tests and add missing ReservaMiddleware ([c903196](https://github.com/uniespacos/uniespacos/commit/c9031968c8e9598f99c2e2e68cd55c14bbfe2dc1))
* **sidebar:** persist state using cookies ([2b80efe](https://github.com/uniespacos/uniespacos/commit/2b80efe5c1c60f053a976ef73dc17b2618054734))
* sincroniza janela de semana no modal de detalhes de reserva ([#410](https://github.com/uniespacos/uniespacos/issues/410)) ([f2b5920](https://github.com/uniespacos/uniespacos/commit/f2b5920b36da6a13a438f0f785b8d91793cc2a0c))
* solving idor reserva authorization ([#253](https://github.com/uniespacos/uniespacos/issues/253)) ([4a59670](https://github.com/uniespacos/uniespacos/commit/4a59670a21d2b847f6ebce9d0d15586b08d8b676))
* **style:** use imported Telescope provider class per Pint fully_qualified_strict_types ([c1a298c](https://github.com/uniespacos/uniespacos/commit/c1a298c13cbb4014e1be930a97fb158a20c9226c))
* **style:** use imported Telescope provider class per Pint fully_qualified_strict_types ([ece021e](https://github.com/uniespacos/uniespacos/commit/ece021e440fc87090076b2d3efa74dc9884695e7))
* substituir a construção de imagens Docker por imagens pré-construídas no compose.prod.yml ([3a71b45](https://github.com/uniespacos/uniespacos/commit/3a71b45f3d79af667f92a4b0db4f61eb4ad666f4))
* **tests:** adicionar verificação para método withoutVite no TestCase e corrigir formatação no ExampleTest ([12c114e](https://github.com/uniespacos/uniespacos/commit/12c114e1e018fd8b33ea16b293fe4668aaf57b5d))
* **tests:** force queue and cache drivers in phpunit config ([231b865](https://github.com/uniespacos/uniespacos/commit/231b8657a83c2ee830b97d87cd568cd130b63895))
* **tests:** remover espaço em branco desnecessário no método setUp e adicionar nova linha no final do arquivo ExampleTest ([9fd628d](https://github.com/uniespacos/uniespacos/commit/9fd628d8b995ecd9eba56c51f3eb7383670aee1d))
* **tests:** run the suite against a dedicated database ([f9a86d0](https://github.com/uniespacos/uniespacos/commit/f9a86d014013e482d4dd299f30a241cc875db081))
* tratar reserva arquivada como estado terminal na avaliação ([#284](https://github.com/uniespacos/uniespacos/issues/284)) ([3efe7a7](https://github.com/uniespacos/uniespacos/commit/3efe7a70abd657a58658c7b8874bfdedbf7f27f7)), closes [#265](https://github.com/uniespacos/uniespacos/issues/265)
* tratar sessão expirada em visita Inertia com reload completo ([#282](https://github.com/uniespacos/uniespacos/issues/282)) ([1af1aac](https://github.com/uniespacos/uniespacos/commit/1af1aacf0d98ed54d5f0007816c5a3de5d5cb7f9))
* **ui:** padronizar layouts, espaçamentos, regras pbac e dashboard do gestor ([#392](https://github.com/uniespacos/uniespacos/issues/392)) ([8449c2b](https://github.com/uniespacos/uniespacos/commit/8449c2b0d8e6775e87fd4a076f3fc869ae4fce63))
* Update .gitignore to include .gemini directory ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Update .gitignore to include .gemini directory ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Use docker compose wait for workspace service readiness ([3ba851e](https://github.com/uniespacos/uniespacos/commit/3ba851e289dcf1c55e9954deae09fc93812b1920))
* **vite:** point page entrypoint to presentation/pages ([5c0cfe6](https://github.com/uniespacos/uniespacos/commit/5c0cfe66da6b9fb3724c59bc78ada8e157cce5de))


### Miscellaneous Chores

* adicionar desabilitação de tipos explícitos do TypeScript em vários arquivos ([b093aed](https://github.com/uniespacos/uniespacos/commit/b093aed9f6d2767a7484294caaa3d449fc8df039))
* atualizar dependências e ajustar configurações do TypeScript ([dc1a58a](https://github.com/uniespacos/uniespacos/commit/dc1a58a2a1b05159682bca135cacc12243cb6a72))
* atualizar pacotes existentes e incluir layers, telescope, pint e larastan ao ambiente de desenvolvimento ([95b9c7f](https://github.com/uniespacos/uniespacos/commit/95b9c7f2514b3ef3bb35b26b88e239c070b7dbc8))
* backfill de changelog para mudanças escondidas em squash refactor ([#403](https://github.com/uniespacos/uniespacos/issues/403)) ([#404](https://github.com/uniespacos/uniespacos/issues/404)) ([9d79f9d](https://github.com/uniespacos/uniespacos/commit/9d79f9d4db64454c4f13014cc3c7813dc25ac412))
* **ci:** remover build de frontend órfão dos jobs de build da imagem ([#331](https://github.com/uniespacos/uniespacos/issues/331)) ([038c057](https://github.com/uniespacos/uniespacos/commit/038c0574fe345fded323ebdcfb0821456b23ba27))
* **deps:** add recharts for the reports dashboard ([d1cd1c9](https://github.com/uniespacos/uniespacos/commit/d1cd1c944eb3d2b6332218edf983a937139469b3))
* **deps:** install spatie/laravel-permission v6 ([75f9bb4](https://github.com/uniespacos/uniespacos/commit/75f9bb4b55fd553b017c12f3a992a8e494bec8b9))
* **deps:** update package-lock.json ([5760636](https://github.com/uniespacos/uniespacos/commit/5760636c92e5966d8a4f7ca42e2a9f1645773fa8))
* **develop:** release 1.3.0-rc ([5b6ffd1](https://github.com/uniespacos/uniespacos/commit/5b6ffd16701793c7fe9695df8647f15206f513be))
* **develop:** release 1.3.0-rc ([38fd635](https://github.com/uniespacos/uniespacos/commit/38fd6353ed09ced4c4848e91c5b78535510cb773))
* **develop:** release 1.3.0-rc.1 ([38b5f15](https://github.com/uniespacos/uniespacos/commit/38b5f15fe2d0f96d9e94c1832a7cf023cf582aac))
* **develop:** release 1.3.0-rc.1 ([934b0b2](https://github.com/uniespacos/uniespacos/commit/934b0b21f496803e271a12eb469da9f55501ced9))
* **develop:** release 1.3.0-rc.10 ([44c10e1](https://github.com/uniespacos/uniespacos/commit/44c10e18c708313c818b84b247901e83c04015bc))
* **develop:** release 1.3.0-rc.10 ([9e2735c](https://github.com/uniespacos/uniespacos/commit/9e2735cb03e98475c6bc7e7fb226e54ea2d2d3cc))
* **develop:** release 1.3.0-rc.11 ([#254](https://github.com/uniespacos/uniespacos/issues/254)) ([07b1515](https://github.com/uniespacos/uniespacos/commit/07b15158dc5572710d88b007da3d6a6727665586))
* **develop:** release 1.3.0-rc.12 ([#257](https://github.com/uniespacos/uniespacos/issues/257)) ([6078b95](https://github.com/uniespacos/uniespacos/commit/6078b958314123c1baa948821f200f09159b534f))
* **develop:** release 1.3.0-rc.13 ([#259](https://github.com/uniespacos/uniespacos/issues/259)) ([f9d16b6](https://github.com/uniespacos/uniespacos/commit/f9d16b651bd1eb2a5952c550f2083532900bfb40))
* **develop:** release 1.3.0-rc.14 ([#262](https://github.com/uniespacos/uniespacos/issues/262)) ([592c1bb](https://github.com/uniespacos/uniespacos/commit/592c1bb09953d05836941948a0839d18b0c2a7a7))
* **develop:** release 1.3.0-rc.15 ([#264](https://github.com/uniespacos/uniespacos/issues/264)) ([12b0be9](https://github.com/uniespacos/uniespacos/commit/12b0be92a5a26443924eb732602295c3094e4bba))
* **develop:** release 1.3.0-rc.16 ([#267](https://github.com/uniespacos/uniespacos/issues/267)) ([990a705](https://github.com/uniespacos/uniespacos/commit/990a7059ecef460016d125d8cbeefc9e3effec5b))
* **develop:** release 1.3.0-rc.17 ([#269](https://github.com/uniespacos/uniespacos/issues/269)) ([918663f](https://github.com/uniespacos/uniespacos/commit/918663fdfb6fd4a957bfebae07a7b277f77a8269))
* **develop:** release 1.3.0-rc.18 ([#271](https://github.com/uniespacos/uniespacos/issues/271)) ([165e81c](https://github.com/uniespacos/uniespacos/commit/165e81c5438886163b63f12c7712050a0b4cb9d7))
* **develop:** release 1.3.0-rc.19 ([#274](https://github.com/uniespacos/uniespacos/issues/274)) ([3714b87](https://github.com/uniespacos/uniespacos/commit/3714b87c292acacf62455c758132b3641523fd35))
* **develop:** release 1.3.0-rc.2 ([4083a88](https://github.com/uniespacos/uniespacos/commit/4083a880d7914e9be419bcfb86fffc65cfda0396))
* **develop:** release 1.3.0-rc.2 ([f3049f0](https://github.com/uniespacos/uniespacos/commit/f3049f04ac5d01a62a3251bb382dca3faf2987e9))
* **develop:** release 1.3.0-rc.20 ([#277](https://github.com/uniespacos/uniespacos/issues/277)) ([81ce246](https://github.com/uniespacos/uniespacos/commit/81ce246ef99177984556a418e8d9faa04059389b))
* **develop:** release 1.3.0-rc.21 ([#279](https://github.com/uniespacos/uniespacos/issues/279)) ([35b3915](https://github.com/uniespacos/uniespacos/commit/35b3915b2ae243c866f7c3c5c0db1dba2a11bad9))
* **develop:** release 1.3.0-rc.22 ([#281](https://github.com/uniespacos/uniespacos/issues/281)) ([ee79eb4](https://github.com/uniespacos/uniespacos/commit/ee79eb4346d67c6d608d4e4add070f36ed952b9a))
* **develop:** release 1.3.0-rc.23 ([#283](https://github.com/uniespacos/uniespacos/issues/283)) ([67fb347](https://github.com/uniespacos/uniespacos/commit/67fb347fb9e7eb7da0413b450e761d5c0aa33205))
* **develop:** release 1.3.0-rc.24 ([#285](https://github.com/uniespacos/uniespacos/issues/285)) ([88a2f16](https://github.com/uniespacos/uniespacos/commit/88a2f16b5da0c91271ff4fc4d3d7fd452790bab7))
* **develop:** release 1.3.0-rc.25 ([#289](https://github.com/uniespacos/uniespacos/issues/289)) ([075562e](https://github.com/uniespacos/uniespacos/commit/075562e3291e972bf8e4b7f02ea97f1bcb61f0fe))
* **develop:** release 1.3.0-rc.26 ([#292](https://github.com/uniespacos/uniespacos/issues/292)) ([51e0401](https://github.com/uniespacos/uniespacos/commit/51e0401822a185880ad5617da2a99cdc589eeddc))
* **develop:** release 1.3.0-rc.27 ([#294](https://github.com/uniespacos/uniespacos/issues/294)) ([358382a](https://github.com/uniespacos/uniespacos/commit/358382ad66f5d1049b0c02239c75b3496a0a563f))
* **develop:** release 1.3.0-rc.28 ([#296](https://github.com/uniespacos/uniespacos/issues/296)) ([5b838cd](https://github.com/uniespacos/uniespacos/commit/5b838cdbce1bcb42d177f3fc016cac1734c8cb9c))
* **develop:** release 1.3.0-rc.29 ([#300](https://github.com/uniespacos/uniespacos/issues/300)) ([9be032b](https://github.com/uniespacos/uniespacos/commit/9be032bbc1d7e96f3cb1416a98b7584b6d519cfc))
* **develop:** release 1.3.0-rc.3 ([3a705e6](https://github.com/uniespacos/uniespacos/commit/3a705e649188ecc19b46d0d9d5ccc6990df38454))
* **develop:** release 1.3.0-rc.3 ([8c3f550](https://github.com/uniespacos/uniespacos/commit/8c3f55038c12de47cb7aae5185f657d3a9428c17))
* **develop:** release 1.3.0-rc.30 ([#303](https://github.com/uniespacos/uniespacos/issues/303)) ([2a7c059](https://github.com/uniespacos/uniespacos/commit/2a7c05926b78c0df7a6471c3e98bc3686e2fba8c))
* **develop:** release 1.3.0-rc.31 ([#305](https://github.com/uniespacos/uniespacos/issues/305)) ([c74c634](https://github.com/uniespacos/uniespacos/commit/c74c634b819b0421452d40b98ae5f2eaa83a2833))
* **develop:** release 1.3.0-rc.32 ([#306](https://github.com/uniespacos/uniespacos/issues/306)) ([8a0f931](https://github.com/uniespacos/uniespacos/commit/8a0f9316d681a10b9424cfa6cc978d6ae186a489))
* **develop:** release 1.3.0-rc.33 ([#310](https://github.com/uniespacos/uniespacos/issues/310)) ([5759e32](https://github.com/uniespacos/uniespacos/commit/5759e323bdbd0f32a2fb8fe1df94289ab269e8bd))
* **develop:** release 1.3.0-rc.34 ([#312](https://github.com/uniespacos/uniespacos/issues/312)) ([3aa8099](https://github.com/uniespacos/uniespacos/commit/3aa8099b6a76086a37ad5b6483928dcb0b07ae77))
* **develop:** release 1.3.0-rc.35 ([#314](https://github.com/uniespacos/uniespacos/issues/314)) ([0b77f80](https://github.com/uniespacos/uniespacos/commit/0b77f800b0a9bc975e249b7e781161ced0398503))
* **develop:** release 1.3.0-rc.36 ([#317](https://github.com/uniespacos/uniespacos/issues/317)) ([6e0d676](https://github.com/uniespacos/uniespacos/commit/6e0d676df7d5b8671cd278b6465fbfdec8f94bcf))
* **develop:** release 1.3.0-rc.37 ([#319](https://github.com/uniespacos/uniespacos/issues/319)) ([bdcd71e](https://github.com/uniespacos/uniespacos/commit/bdcd71efdf30f1594708410477a5c6cbb29fb8ad))
* **develop:** release 1.3.0-rc.38 ([#320](https://github.com/uniespacos/uniespacos/issues/320)) ([aabdf77](https://github.com/uniespacos/uniespacos/commit/aabdf774cc1450f33e05355705f56cb316aee2b4))
* **develop:** release 1.3.0-rc.39 ([#324](https://github.com/uniespacos/uniespacos/issues/324)) ([3a87d43](https://github.com/uniespacos/uniespacos/commit/3a87d4321389d8563a5dceda8273d76800615cde))
* **develop:** release 1.3.0-rc.4 ([809ec30](https://github.com/uniespacos/uniespacos/commit/809ec30f168c2ef9bdfb495e4075fb2e784204a9))
* **develop:** release 1.3.0-rc.4 ([10fd9f4](https://github.com/uniespacos/uniespacos/commit/10fd9f43d0d753d004fe61d17569358bfd2488f6))
* **develop:** release 1.3.0-rc.40 ([#327](https://github.com/uniespacos/uniespacos/issues/327)) ([5670531](https://github.com/uniespacos/uniespacos/commit/56705317379d72ae5ea1af091d7f3b97f31edc56))
* **develop:** release 1.3.0-rc.41 ([#330](https://github.com/uniespacos/uniespacos/issues/330)) ([a2ec6f2](https://github.com/uniespacos/uniespacos/commit/a2ec6f2346f70ac6871cebac52616711dbe6dc52))
* **develop:** release 1.3.0-rc.42 ([#332](https://github.com/uniespacos/uniespacos/issues/332)) ([e1f046a](https://github.com/uniespacos/uniespacos/commit/e1f046abc72dc332e66261205254c28f1d355f8f))
* **develop:** release 1.3.0-rc.43 ([#334](https://github.com/uniespacos/uniespacos/issues/334)) ([4cdebcc](https://github.com/uniespacos/uniespacos/commit/4cdebcc1840bdc6abf16eef01369ad83cea569f4))
* **develop:** release 1.3.0-rc.44 ([#336](https://github.com/uniespacos/uniespacos/issues/336)) ([25eb425](https://github.com/uniespacos/uniespacos/commit/25eb42521bfc5704a647b31fb06fe8f1fb08a0e4))
* **develop:** release 1.3.0-rc.45 ([#339](https://github.com/uniespacos/uniespacos/issues/339)) ([854bf76](https://github.com/uniespacos/uniespacos/commit/854bf7675eed36aa23956e7b7cf6b5d6f6bd4662))
* **develop:** release 1.3.0-rc.46 ([#342](https://github.com/uniespacos/uniespacos/issues/342)) ([cc94670](https://github.com/uniespacos/uniespacos/commit/cc94670241d2bca30b88a1ab6f9d2932db470975))
* **develop:** release 1.3.0-rc.47 ([#345](https://github.com/uniespacos/uniespacos/issues/345)) ([ee11d43](https://github.com/uniespacos/uniespacos/commit/ee11d43970d417f86409f62c1c0cb852b0d70a28))
* **develop:** release 1.3.0-rc.48 ([#348](https://github.com/uniespacos/uniespacos/issues/348)) ([2098e5d](https://github.com/uniespacos/uniespacos/commit/2098e5dcad5df3ef068716bd4fb7939adaaf1880))
* **develop:** release 1.3.0-rc.49 ([#350](https://github.com/uniespacos/uniespacos/issues/350)) ([6cdd82b](https://github.com/uniespacos/uniespacos/commit/6cdd82bed3c781bbf01e16578fe862c4d0ae2e51))
* **develop:** release 1.3.0-rc.5 ([8aad934](https://github.com/uniespacos/uniespacos/commit/8aad9343e94297974bb450127d17f97bbbf3d459))
* **develop:** release 1.3.0-rc.5 ([ff58958](https://github.com/uniespacos/uniespacos/commit/ff589580835df9e63662e8b392e1da416e17286a))
* **develop:** release 1.3.0-rc.50 ([#354](https://github.com/uniespacos/uniespacos/issues/354)) ([e46be09](https://github.com/uniespacos/uniespacos/commit/e46be09707aea8986a6182c821ad7ea00942e6e2))
* **develop:** release 1.3.0-rc.51 ([#356](https://github.com/uniespacos/uniespacos/issues/356)) ([946df06](https://github.com/uniespacos/uniespacos/commit/946df06d1931e34928bacc9893b6df0274a16a4c))
* **develop:** release 1.3.0-rc.52 ([#358](https://github.com/uniespacos/uniespacos/issues/358)) ([2383027](https://github.com/uniespacos/uniespacos/commit/238302759feb828c293e52108a86209493f9c635))
* **develop:** release 1.3.0-rc.53 ([#360](https://github.com/uniespacos/uniespacos/issues/360)) ([9d1ce3f](https://github.com/uniespacos/uniespacos/commit/9d1ce3f8f145d5daf80087ca83e9344182ab5477))
* **develop:** release 1.3.0-rc.54 ([#362](https://github.com/uniespacos/uniespacos/issues/362)) ([2412fc5](https://github.com/uniespacos/uniespacos/commit/2412fc52cbe5a252b4a826fa574023d62cc7b094))
* **develop:** release 1.3.0-rc.55 ([#364](https://github.com/uniespacos/uniespacos/issues/364)) ([d955d29](https://github.com/uniespacos/uniespacos/commit/d955d29c1ea1091625e07e872562f2847b3c322e))
* **develop:** release 1.3.0-rc.56 ([#366](https://github.com/uniespacos/uniespacos/issues/366)) ([258d4a7](https://github.com/uniespacos/uniespacos/commit/258d4a760cc731080294df0d314239452ebb0822))
* **develop:** release 1.3.0-rc.57 ([#368](https://github.com/uniespacos/uniespacos/issues/368)) ([80809eb](https://github.com/uniespacos/uniespacos/commit/80809eba4a17da5c61158fb4417cc399caa85fc2))
* **develop:** release 1.3.0-rc.58 ([#370](https://github.com/uniespacos/uniespacos/issues/370)) ([a6d44dd](https://github.com/uniespacos/uniespacos/commit/a6d44dd9e2f8b6b88118209bd5c0b3bb2c50d52a))
* **develop:** release 1.3.0-rc.59 ([#372](https://github.com/uniespacos/uniespacos/issues/372)) ([affd786](https://github.com/uniespacos/uniespacos/commit/affd786c78b430f4a43f0b5b3bfa26b537ca5ed0))
* **develop:** release 1.3.0-rc.6 ([baa85d0](https://github.com/uniespacos/uniespacos/commit/baa85d0889b7e6cf0e7610e0de74b9084c5e1339))
* **develop:** release 1.3.0-rc.6 ([b32e5d9](https://github.com/uniespacos/uniespacos/commit/b32e5d9312d0d59bd27f64c21853d99d4e81730d))
* **develop:** release 1.3.0-rc.60 ([#376](https://github.com/uniespacos/uniespacos/issues/376)) ([226e61e](https://github.com/uniespacos/uniespacos/commit/226e61e079d5ce194ee68b8dff06e4c5c79a814c))
* **develop:** release 1.3.0-rc.61 ([#378](https://github.com/uniespacos/uniespacos/issues/378)) ([7b6c162](https://github.com/uniespacos/uniespacos/commit/7b6c162af2773347b6f98fdd7443e213a06815c0))
* **develop:** release 1.3.0-rc.62 ([#380](https://github.com/uniespacos/uniespacos/issues/380)) ([1d604f8](https://github.com/uniespacos/uniespacos/commit/1d604f840ee541239dce1d9c9412d207080f311e))
* **develop:** release 1.3.0-rc.63 ([#382](https://github.com/uniespacos/uniespacos/issues/382)) ([6c593ed](https://github.com/uniespacos/uniespacos/commit/6c593ed636341b1b65bad1bad7710457a59b3229))
* **develop:** release 1.3.0-rc.64 ([#384](https://github.com/uniespacos/uniespacos/issues/384)) ([0475f6e](https://github.com/uniespacos/uniespacos/commit/0475f6ec715c9eeef692a86a67a761925e72042f))
* **develop:** release 1.3.0-rc.65 ([#387](https://github.com/uniespacos/uniespacos/issues/387)) ([a05ae70](https://github.com/uniespacos/uniespacos/commit/a05ae70213d9816bc91d0c4fdba66553aa0f31d6))
* **develop:** release 1.3.0-rc.66 ([#389](https://github.com/uniespacos/uniespacos/issues/389)) ([167136e](https://github.com/uniespacos/uniespacos/commit/167136e39200b9c09991182b79aae67dde8c6b1a))
* **develop:** release 1.3.0-rc.67 ([#391](https://github.com/uniespacos/uniespacos/issues/391)) ([2713ab3](https://github.com/uniespacos/uniespacos/commit/2713ab33769d03b87b485b7678e1e924c72da1af))
* **develop:** release 1.3.0-rc.68 ([#393](https://github.com/uniespacos/uniespacos/issues/393)) ([ebc343c](https://github.com/uniespacos/uniespacos/commit/ebc343cad3f6993175e75951e99cd1580c45c4cc))
* **develop:** release 1.3.0-rc.69 ([#396](https://github.com/uniespacos/uniespacos/issues/396)) ([90232b4](https://github.com/uniespacos/uniespacos/commit/90232b4e5ab99a90be329a9b5cc5634eb4208dc5))
* **develop:** release 1.3.0-rc.7 ([34f6a81](https://github.com/uniespacos/uniespacos/commit/34f6a81d4fd16ac393800630f3fc71eae81957eb))
* **develop:** release 1.3.0-rc.7 ([e580709](https://github.com/uniespacos/uniespacos/commit/e5807092ccd37729bb6832b7f10ede0de8ff6a2d))
* **develop:** release 1.3.0-rc.70 ([#400](https://github.com/uniespacos/uniespacos/issues/400)) ([4c5179a](https://github.com/uniespacos/uniespacos/commit/4c5179a68fa912041e8e47a87c98b425ab98fa15))
* **develop:** release 1.3.0-rc.71 ([#402](https://github.com/uniespacos/uniespacos/issues/402)) ([0306320](https://github.com/uniespacos/uniespacos/commit/030632046413873b382bd16f760a44746262692a))
* **develop:** release 1.3.0-rc.72 ([#405](https://github.com/uniespacos/uniespacos/issues/405)) ([2d10c46](https://github.com/uniespacos/uniespacos/commit/2d10c461b2867cb048390efa5d1e6c056ca10200))
* **develop:** release 1.3.0-rc.73 ([#407](https://github.com/uniespacos/uniespacos/issues/407)) ([e8d6edd](https://github.com/uniespacos/uniespacos/commit/e8d6edd7e531727a56fc521babc4f9739b1b6890))
* **develop:** release 1.3.0-rc.74 ([#409](https://github.com/uniespacos/uniespacos/issues/409)) ([35c0536](https://github.com/uniespacos/uniespacos/commit/35c05366cd425374bf0724b18208aa53f548d905))
* **develop:** release 1.3.0-rc.75 ([#411](https://github.com/uniespacos/uniespacos/issues/411)) ([37180b5](https://github.com/uniespacos/uniespacos/commit/37180b5caa8ce7fdb35fc9667ea04e7026dac32e))
* **develop:** release 1.3.0-rc.76 ([#413](https://github.com/uniespacos/uniespacos/issues/413)) ([c7f2762](https://github.com/uniespacos/uniespacos/commit/c7f2762e8f09533a3a1a4244241d0e4d4bde9b0c))
* **develop:** release 1.3.0-rc.77 ([#416](https://github.com/uniespacos/uniespacos/issues/416)) ([2b6daef](https://github.com/uniespacos/uniespacos/commit/2b6daef482aab2c9ff9927145b6f54d94373ce04))
* **develop:** release 1.3.0-rc.78 ([#418](https://github.com/uniespacos/uniespacos/issues/418)) ([be5a808](https://github.com/uniespacos/uniespacos/commit/be5a80881c1e802678e4d57951760446104a2a00))
* **develop:** release 1.3.0-rc.79 ([#420](https://github.com/uniespacos/uniespacos/issues/420)) ([8a75a29](https://github.com/uniespacos/uniespacos/commit/8a75a299ec18eec7a1fbe7faa61811c946bd546d))
* **develop:** release 1.3.0-rc.8 ([3c06fab](https://github.com/uniespacos/uniespacos/commit/3c06fab465ebc5839d334ea2a321e76e75bf7a13))
* **develop:** release 1.3.0-rc.8 ([cf900e0](https://github.com/uniespacos/uniespacos/commit/cf900e0bb42223e7ec2e6c93278d304fe1388110))
* **develop:** release 1.3.0-rc.80 ([#423](https://github.com/uniespacos/uniespacos/issues/423)) ([4704f4e](https://github.com/uniespacos/uniespacos/commit/4704f4e54c6985be6a35ab1661f3f8182cef1a82))
* **develop:** release 1.3.0-rc.81 ([#425](https://github.com/uniespacos/uniespacos/issues/425)) ([368b0c7](https://github.com/uniespacos/uniespacos/commit/368b0c76152b2c29f8dcdbb1418c7f203c275887))
* **develop:** release 1.3.0-rc.82 ([#428](https://github.com/uniespacos/uniespacos/issues/428)) ([bfdc4cd](https://github.com/uniespacos/uniespacos/commit/bfdc4cda6c2564fd4e1723affe290d438cf82864))
* **develop:** release 1.3.0-rc.83 ([e4bf0ad](https://github.com/uniespacos/uniespacos/commit/e4bf0adacc566bc40c472524fc9abfe5150cfc6c))
* **develop:** release 1.3.0-rc.83 ([e1ef689](https://github.com/uniespacos/uniespacos/commit/e1ef689e08979c4f376b3a8b5932778236164884))
* **develop:** release 1.3.0-rc.84 ([#433](https://github.com/uniespacos/uniespacos/issues/433)) ([5285f6c](https://github.com/uniespacos/uniespacos/commit/5285f6c84907070cd3be46638fc60d784b0da1e0))
* **develop:** release 1.3.0-rc.9 ([99c0181](https://github.com/uniespacos/uniespacos/commit/99c01813e7083cc9eb2f54e438a2a3cbaf103dfa))
* **develop:** release 1.3.0-rc.9 ([7a90dac](https://github.com/uniespacos/uniespacos/commit/7a90dac706bda8ebff17f316a3d2116911f95d52))
* **docker:** enable gd extension in dev php images ([0d56d4e](https://github.com/uniespacos/uniespacos/commit/0d56d4eb31c056fc8ea2d5398f37f76e77732d60))
* elevar rigor de lint/análise estática e proibir comentário inline redundante ([#288](https://github.com/uniespacos/uniespacos/issues/288)) ([983277a](https://github.com/uniespacos/uniespacos/commit/983277ab7e561b9f96710393e3a8b1e1000579fc))
* executar fase 1 de fundacao configuracao e clean code ([#371](https://github.com/uniespacos/uniespacos/issues/371)) ([a678b2a](https://github.com/uniespacos/uniespacos/commit/a678b2a7246f8b04b5c1701d10e57c59c4b9f9bd))
* fix pint issues ([44531a9](https://github.com/uniespacos/uniespacos/commit/44531a9b5cce22cd0a0d0dada68a3f5ad29a1fb6))
* **frontend:** modernizar ecossistema para react 19, tailwind v4 e sanear eslint ([#377](https://github.com/uniespacos/uniespacos/issues/377)) ([edca903](https://github.com/uniespacos/uniespacos/commit/edca9038477f7962ac15e7dbc5bf8380b329e698))
* ignore local tooling artifacts ([ecad18a](https://github.com/uniespacos/uniespacos/commit/ecad18a3b4b5fe6b521c807cf65f2bc6eb200d4a))
* **main:** release 1.1.0 ([#214](https://github.com/uniespacos/uniespacos/issues/214)) ([26f6917](https://github.com/uniespacos/uniespacos/commit/26f691743df05e44ee10056922f0bf337812eed4))
* **main:** release 1.2.0 ([#216](https://github.com/uniespacos/uniespacos/issues/216)) ([28edd53](https://github.com/uniespacos/uniespacos/commit/28edd53e251212471c5e34bd053ea0fee290c8e1))
* **main:** release 1.2.1 ([#218](https://github.com/uniespacos/uniespacos/issues/218)) ([85fb2b0](https://github.com/uniespacos/uniespacos/commit/85fb2b0f5d4c11a28e9d110ae3ede1f59bfdba85))
* **main:** release 1.2.2 ([f318b96](https://github.com/uniespacos/uniespacos/commit/f318b962a4f050507315f7627e46471f06542a5a))
* **main:** release 1.2.2 ([edacd5e](https://github.com/uniespacos/uniespacos/commit/edacd5ecec2df436ce1acde5fd12306cb63e12dd))
* **main:** release 1.2.3 ([c19b91d](https://github.com/uniespacos/uniespacos/commit/c19b91d0352826211db1b5b707e2038b3cd5586a))
* **main:** release 1.2.3 ([5d5fa27](https://github.com/uniespacos/uniespacos/commit/5d5fa27dae64acd5b7d985844490350294591e0d))
* **main:** release 1.3.0 ([#252](https://github.com/uniespacos/uniespacos/issues/252)) ([ea8ffcb](https://github.com/uniespacos/uniespacos/commit/ea8ffcb152a69efb0f0adabcd7a750184e1cd040))
* **refactor:** update implementation plan with TS resolution and phases ([8d808bc](https://github.com/uniespacos/uniespacos/commit/8d808bc0d992264461e067ae5916ec466044edc0))
* removendo actions gemini-cli ([d1f1d67](https://github.com/uniespacos/uniespacos/commit/d1f1d67ea64eabaeab12e04d9f027b02fbe725f7))
* remover comentarios do codigo ([#363](https://github.com/uniespacos/uniespacos/issues/363)) ([c81951f](https://github.com/uniespacos/uniespacos/commit/c81951fdef77135d40bbc9631f0766d1a2f2eb9b))
* remover documentação morta e duplicada ([#293](https://github.com/uniespacos/uniespacos/issues/293)) ([55399fc](https://github.com/uniespacos/uniespacos/commit/55399fcc3d6974f3c913b1b37f4302afc20439a0))
* remover eventos de pull_request e branches desnecessários do workflow de validação de produção ([a51e8b6](https://github.com/uniespacos/uniespacos/commit/a51e8b6da733f821a1b9eb016d4b1cba8ac4c4ff))
* reorganizar .env.example e documentar secrets de deploy ([#295](https://github.com/uniespacos/uniespacos/issues/295)) ([466f550](https://github.com/uniespacos/uniespacos/commit/466f5502794bc75524e2841f528461434a534d2c))
* **seeders:** seed named test users for institucional, gestor, comum ([dda397a](https://github.com/uniespacos/uniespacos/commit/dda397a6ce454ae8ff285dd85cc237099ddd1cda))
* sincronizar main em develop após release 1.3.0 ([179235e](https://github.com/uniespacos/uniespacos/commit/179235e572255342c75c512d301effd1c4430c03))
* sincronizar main em develop após release 1.3.0 ([#427](https://github.com/uniespacos/uniespacos/issues/427)) ([d51546b](https://github.com/uniespacos/uniespacos/commit/d51546b3c00348af4792e04349ef27f1685208e8))
* sincronizar main em develop após release 1.4.1 ([#436](https://github.com/uniespacos/uniespacos/issues/436)) ([df99829](https://github.com/uniespacos/uniespacos/commit/df998294cda1d265061d19b0e0c8d0c18ba580bd))
* update dependencies ([63b880e](https://github.com/uniespacos/uniespacos/commit/63b880e51ce421f082eee2c1b38ca9e50f9a6eaa))
* update dependencies and clean up code ([4e0d2c1](https://github.com/uniespacos/uniespacos/commit/4e0d2c108ba2336496776308a9f78ff2bb0d149f))
* update docs ([#118](https://github.com/uniespacos/uniespacos/issues/118)) ([e0507f0](https://github.com/uniespacos/uniespacos/commit/e0507f0ea8ce9833167ab9d77f454ad99548e1a7))
* update npm dependencies ([55a549e](https://github.com/uniespacos/uniespacos/commit/55a549ecf3d2016684c87f78c4ec93cea12a7f3c))

## [1.4.1](https://github.com/uniespacos/uniespacos/compare/v1.4.0...v1.4.1) (2026-10-01)


### Bug Fixes

* desabilita HTTP/3 no Caddy de produção, mantendo apenas h1 e h2 ([#434](https://github.com/uniespacos/uniespacos/issues/434)) ([b3d29db](https://github.com/uniespacos/uniespacos/commit/b3d29db20de8db096cbcd4c7f4d8dea453789576))

## [1.4.0](https://github.com/uniespacos/uniespacos/compare/v1.3.0...v1.4.0) (2026-09-28)


### Features

* [#106](https://github.com/uniespacos/uniespacos/issues/106) — dia da semana nos headers de turno ([#323](https://github.com/uniespacos/uniespacos/issues/323)) ([c52b4e7](https://github.com/uniespacos/uniespacos/commit/c52b4e7cc226e0edee16991c2d0251aac36a3a7b))
* acompanhamento em tempo real de reservas na agenda do espaço ([9f00dec](https://github.com/uniespacos/uniespacos/commit/9f00decc9a842b2e831c4e1440dddf0a0fb6d189))
* add agent infrastructure, project documentation, and development conventions for UniEspaços ([#333](https://github.com/uniespacos/uniespacos/issues/333)) ([aac8dbf](https://github.com/uniespacos/uniespacos/commit/aac8dbf1b1d9278ed0c70e73da2f738b13faf4f7))
* add new implementations and solving some problems ([4b22231](https://github.com/uniespacos/uniespacos/commit/4b22231099254d32ec7d214997530cf2b36f7884))
* auto-reload da agenda para qualquer usuário (GAP-11, fase 1) ([#326](https://github.com/uniespacos/uniespacos/issues/326)) ([f9c03af](https://github.com/uniespacos/uniespacos/commit/f9c03aff9698a463619b77effac850ebb5ffa135))
* **design:** modernização de design system, eficiência mobile e theming catppuccin ([#379](https://github.com/uniespacos/uniespacos/issues/379)) ([6543e72](https://github.com/uniespacos/uniespacos/commit/6543e7268f0579e6cb990ebb75e1d1ce9117a89a))
* despachar ValidateReservationConflictsJob ao final de UpdateReservaJob ([#313](https://github.com/uniespacos/uniespacos/issues/313)) ([2202940](https://github.com/uniespacos/uniespacos/commit/2202940a60a9707a8ff7cfbcee08229c3a1660df))
* disparar evento Reverb ao término de ValidateReservationConflictsJob ([f2d7dd0](https://github.com/uniespacos/uniespacos/commit/f2d7dd05fc7ad6d1f895dbe80814f097c07552b7))
* Fase 4 - Enriquecimento de canais WebSocket e atualização em tempo real de espaços ([#338](https://github.com/uniespacos/uniespacos/issues/338)) ([197b202](https://github.com/uniespacos/uniespacos/commit/197b2022c5dbdaba35b9e71ecd7df23bcf0488c9))
* **frontend:** harmonização arquitetural e atomic design (fase 4) ([#374](https://github.com/uniespacos/uniespacos/issues/374)) ([15402fc](https://github.com/uniespacos/uniespacos/commit/15402fcc1cd1332cd7a4b27f83e6aa92ebba70d6))
* GAP-03 com validação de autorização + UX de contadores ([#302](https://github.com/uniespacos/uniespacos/issues/302)) ([61e3c9a](https://github.com/uniespacos/uniespacos/commit/61e3c9ab371cf56c59752b93f00eb27563e6f65d))
* implementar auto-reload em AvaliarReservaPage ao término de validação de conflitos ([11f5999](https://github.com/uniespacos/uniespacos/commit/11f59996d408993a625dbd94dedca799145ecc7a))
* implementar contratos tipados ssot, arquitetura de i18n e testes de sincronizacao ([#390](https://github.com/uniespacos/uniespacos/issues/390)) ([8650cb9](https://github.com/uniespacos/uniespacos/commit/8650cb9dfe1d817cce535a3f0570a2f4567c5f80))
* modernizar telas de autenticacao com splitlayout institucional e medidor de forca de senha ([#386](https://github.com/uniespacos/uniespacos/issues/386)) ([cba4515](https://github.com/uniespacos/uniespacos/commit/cba45157b9a3237439c95be04e2703554927ed0c))
* redesign completo de UX e acessibilidade nas telas de autenticação ([#419](https://github.com/uniespacos/uniespacos/issues/419)) ([8330208](https://github.com/uniespacos/uniespacos/commit/8330208138e28099a61d4fd0a151c0810021a55c))
* registry singleton de canais Echo com migração de consumidores (GAP-11, Fase 3) ([8c4bb98](https://github.com/uniespacos/uniespacos/commit/8c4bb9867150626d0715163c5fda09a3262e6ab1))
* tornar fluxo do usuário comum mais direto até a reserva ([#276](https://github.com/uniespacos/uniespacos/issues/276)) ([7da06da](https://github.com/uniespacos/uniespacos/commit/7da06da6e46f981d7f6d5f795ed4e8d475345444))


### Bug Fixes

* **#255:** recalcular data_inicial/data_final no escopo single ([fa758ae](https://github.com/uniespacos/uniespacos/commit/fa758ae39539fb4c112786da33e42cca877f78d9))
* adiciona declare(strict_types=1) na migration de revogação de permissão ([#347](https://github.com/uniespacos/uniespacos/issues/347)) ([f234e23](https://github.com/uniespacos/uniespacos/commit/f234e2360c343a0449baa1f951b20494d7290127))
* admin não gerencia mais reservas de terceiros (cancelamento) ([#344](https://github.com/uniespacos/uniespacos/issues/344)) ([a6c69df](https://github.com/uniespacos/uniespacos/commit/a6c69df0fb80d8a40fa306339562cd199dc66de4))
* **agentes:** corrigir estrutura de i18n ficticia e ambiguidade de PR em planner/frontend/master ([#395](https://github.com/uniespacos/uniespacos/issues/395)) ([f5b8fce](https://github.com/uniespacos/uniespacos/commit/f5b8fce28729ce6f73fcef66008d23b4915ff418))
* ajustando identidade visual e correções de performace ([#268](https://github.com/uniespacos/uniespacos/issues/268)) ([1b11e12](https://github.com/uniespacos/uniespacos/commit/1b11e12b89dfac2ff2f2eae635618371fd7b19d3))
* auditoria no codigo e padroes arquiteturais ([#359](https://github.com/uniespacos/uniespacos/issues/359)) ([7ecd6f7](https://github.com/uniespacos/uniespacos/commit/7ecd6f72f077ab8d263e94ad35e1f1b6da5ba214))
* autorizacao em roles, try-catch em notificacoes e correcao de estado no seletor de instituicao ([#365](https://github.com/uniespacos/uniespacos/issues/365)) ([171f5f7](https://github.com/uniespacos/uniespacos/commit/171f5f7d7aa4604882d5d8f6e89681301ee6049d))
* **ci:** corrigir tipagem e podar supressoes de eslint para cicd staging ([#381](https://github.com/uniespacos/uniespacos/issues/381)) ([ffb522e](https://github.com/uniespacos/uniespacos/commit/ffb522ec8a8edc64f4522dc21e3cefea9c6cf010))
* **ci:** incluir globais de node e jest para __mocks__ no eslint.config.js ([#383](https://github.com/uniespacos/uniespacos/issues/383)) ([b5eb0b5](https://github.com/uniespacos/uniespacos/commit/b5eb0b5f7cdc7d4579b0ec3aca40f285b4692546))
* consolida melhorias pendentes das fases 00-05 (frontend) ([#401](https://github.com/uniespacos/uniespacos/issues/401)) ([d3749a7](https://github.com/uniespacos/uniespacos/commit/d3749a750c70ce62ff24422dd93ea4bf7af043a8))
* consolidar 6 fases do plano de qualidade e conformidade (2026-09-01) ([#422](https://github.com/uniespacos/uniespacos/issues/422)) ([d6fd3a6](https://github.com/uniespacos/uniespacos/commit/d6fd3a67f49edaf44a390c26ad89030367e21a7a))
* corrige drawer mobile e reusa card canônico de reserva no dashboard ([#415](https://github.com/uniespacos/uniespacos/issues/415)) ([8f6c7d5](https://github.com/uniespacos/uniespacos/commit/8f6c7d5fa634f2279ab845229f1e3560db5fdff3))
* corrige estilo de código no UpdateReservaJob (Pint) ([fe74b12](https://github.com/uniespacos/uniespacos/commit/fe74b121137166fcda6a41cede75b4eff2d3f8bd))
* corrigindo ordem de gestores turno ([#258](https://github.com/uniespacos/uniespacos/issues/258)) ([4374bcd](https://github.com/uniespacos/uniespacos/commit/4374bcdafb88fd4802d83dc53d09cd3df8a1b2d7))
* corrigir crash de tooltip com labels dinâmicos em gráficos de relatório ([#424](https://github.com/uniespacos/uniespacos/issues/424)) ([178a043](https://github.com/uniespacos/uniespacos/commit/178a04372631264a0c4ca19b9ebaa0190bfbe3c1))
* corrigir erros ESLint no teste e componentes React ([#309](https://github.com/uniespacos/uniespacos/issues/309)) ([e6b64ff](https://github.com/uniespacos/uniespacos/commit/e6b64ff751e4b767e033fa1a7dba2316127fb87c))
* corrigir eslint-suppressions.json órfão que quebrava o CI/CD Staging ([#291](https://github.com/uniespacos/uniespacos/issues/291)) ([f6293db](https://github.com/uniespacos/uniespacos/commit/f6293db67dc7d689dd0a0e7e24f550637f9d8254))
* corrigir testes com datas fixas que venceram ([3b7dc13](https://github.com/uniespacos/uniespacos/commit/3b7dc1318487eec4c3d9131c78c2bd0bc6a39840))
* corrigir testes com datas fixas que venceram ([3acca62](https://github.com/uniespacos/uniespacos/commit/3acca6205d1e581b2a201d27237c6e74f0ab0952))
* **echo:** parametrizar tipos e eliminar suppressões de eslint ([#341](https://github.com/uniespacos/uniespacos/issues/341)) ([4ac7692](https://github.com/uniespacos/uniespacos/commit/4ac7692216b984c1e8ab8047169ba40e405bc6ce))
* escopa contagens de Horario por agenda em ReservaConcorrenciaTest ([#408](https://github.com/uniespacos/uniespacos/issues/408)) ([808c210](https://github.com/uniespacos/uniespacos/commit/808c2104fd012056957c3f34867f4b5339aa5e67))
* excluir arquivos de teste do glob de páginas do Vite ([#357](https://github.com/uniespacos/uniespacos/issues/357)) ([c617533](https://github.com/uniespacos/uniespacos/commit/c617533b60684ff450e2f9e4f2f8a0881da86020))
* exibir modulo e andar na listagem de reservas ([#261](https://github.com/uniespacos/uniespacos/issues/261)) ([4cd67ea](https://github.com/uniespacos/uniespacos/commit/4cd67ea613dc4f11053dad8d85f62c78bfff4c7b)), closes [#105](https://github.com/uniespacos/uniespacos/issues/105)
* fase 2 da auditoria de codigo ([#361](https://github.com/uniespacos/uniespacos/issues/361)) ([5d4e08f](https://github.com/uniespacos/uniespacos/commit/5d4e08f09bb9c828a11264f295c620f51de8b956))
* gerar e-mail com entropia real em UserFactory para evitar colisão entre testes ([#328](https://github.com/uniespacos/uniespacos/issues/328)) ([cca81aa](https://github.com/uniespacos/uniespacos/commit/cca81aa5981bfa86073d56f816a9a8be3dfef711))
* horários no calendário mobile de avaliação + redesign de UX ([#414](https://github.com/uniespacos/uniespacos/issues/414)) ([caa87af](https://github.com/uniespacos/uniespacos/commit/caa87af64c449353b69aad9cce9c6f5b7c58ae4d))
* impedir ressurreição de reserva arquivada em avaliação ([#265](https://github.com/uniespacos/uniespacos/issues/265)) ([#299](https://github.com/uniespacos/uniespacos/issues/299)) ([5161d2b](https://github.com/uniespacos/uniespacos/commit/5161d2bcc3eac1d7a5a94c2452967d184dba8b64))
* improve type safety in calendar-slot-cell with explicit boolean comparisons ([#353](https://github.com/uniespacos/uniespacos/issues/353)) ([c9ddf2a](https://github.com/uniespacos/uniespacos/commit/c9ddf2a01802154987e86f9bdcd7fc8ff80fa572))
* improve type safety in calendar-slot-cell with explicit boolean comparisons ([#355](https://github.com/uniespacos/uniespacos/issues/355)) ([27a5cbc](https://github.com/uniespacos/uniespacos/commit/27a5cbcbaa877033f5d2ad07a6f6e7261c061382))
* integridade arquitetural no backend, payload sob demanda de setores e adocao de enums ([#367](https://github.com/uniespacos/uniespacos/issues/367)) ([41702c7](https://github.com/uniespacos/uniespacos/commit/41702c7e6fc4218794a803f42ebf4b7b96a5b825))
* issue semana reserva notificacao ([#256](https://github.com/uniespacos/uniespacos/issues/256)) ([3b62a3e](https://github.com/uniespacos/uniespacos/commit/3b62a3e54de4bca11623dc54b0cd0c5db1b9adab))
* **lint:** ajustar quebra de linha com pint em InstitucionalRelatoriosTest ([#388](https://github.com/uniespacos/uniespacos/issues/388)) ([a11737d](https://github.com/uniespacos/uniespacos/commit/a11737d2edcd8c26ce65fffb22db2a05b193117b))
* melhora contraste e clareza dos slots de horário no calendário ([#349](https://github.com/uniespacos/uniespacos/issues/349)) ([0053c48](https://github.com/uniespacos/uniespacos/commit/0053c48a2e1b454138081034410f05e49f4b1812))
* melhorias de usabilidade e responsividade mobile ([#412](https://github.com/uniespacos/uniespacos/issues/412)) ([36dd2b6](https://github.com/uniespacos/uniespacos/commit/36dd2b633d1040adb078b1eac3ac57c434ad4708))
* modal branco ao criar reserva e calendário sem atualização em tempo real ([#307](https://github.com/uniespacos/uniespacos/issues/307)) ([9058b73](https://github.com/uniespacos/uniespacos/commit/9058b737cde9a47beb0b9508d9df1795fe3cf4f4))
* otimizar Gerenciar Usuarios, corrigir N+1 de favoritos e mapear nome do andar ([#270](https://github.com/uniespacos/uniespacos/issues/270)) ([238cf75](https://github.com/uniespacos/uniespacos/commit/238cf75ccdf9741d45e317f4526e0db67e018b0f))
* padronizacao no frontend, atomic design, tokens semanticos e busca debounced ([#369](https://github.com/uniespacos/uniespacos/issues/369)) ([9d19d8e](https://github.com/uniespacos/uniespacos/commit/9d19d8ecf13258736896d4ae6a0eb2b1157f19b4))
* padronizar arquitetura frontend e unificar filtro de espacos ([#273](https://github.com/uniespacos/uniespacos/issues/273)) ([aecbb0e](https://github.com/uniespacos/uniespacos/commit/aecbb0ecf0e30c0ab5c5023bff69d226226d982b))
* padronizar envelope de erro JSON e logging da aplicacao ([#263](https://github.com/uniespacos/uniespacos/issues/263)) ([a504887](https://github.com/uniespacos/uniespacos/commit/a504887ac0c60fa6aaffbe31a6aaba1eee49fba0))
* rebalancear hierarquia visual de ações destrutivas (Fases 1+2) ([#399](https://github.com/uniespacos/uniespacos/issues/399)) ([cf7b7b7](https://github.com/uniespacos/uniespacos/commit/cf7b7b769fd94eb091fd9622cb4041289e249153))
* recolher filtros avançados da busca de espaços no mobile ([#280](https://github.com/uniespacos/uniespacos/issues/280)) ([3e2649a](https://github.com/uniespacos/uniespacos/commit/3e2649a2faaa864bfd08560ca88c24206e86bb17))
* reestiliza tela de login com logo oficial e tema light como padrão ([#417](https://github.com/uniespacos/uniespacos/issues/417)) ([d9fe992](https://github.com/uniespacos/uniespacos/commit/d9fe992ae08e2689b2212a2e155998bbcd314281))
* reforca validacao de conflitos, lock de concorrencia e datas em reservas ([#406](https://github.com/uniespacos/uniespacos/issues/406)) ([96f8dc1](https://github.com/uniespacos/uniespacos/commit/96f8dc1c742b2abcd1d0f1ec612de1411d4f108f))
* remove gap 01 obsolete ([#318](https://github.com/uniespacos/uniespacos/issues/318)) ([b7404ab](https://github.com/uniespacos/uniespacos/commit/b7404abe9b17635902b0fe533b218475f8dfcd67))
* remover cards de status de reservas do dashboard do usuário comum ([#278](https://github.com/uniespacos/uniespacos/issues/278)) ([678eb12](https://github.com/uniespacos/uniespacos/commit/678eb123ed2b6bf957642b5f1c858c35e5cea453))
* remover hook obsoleto useReservationValidation de AvaliarReservaPage ([#316](https://github.com/uniespacos/uniespacos/issues/316)) ([f1609fa](https://github.com/uniespacos/uniespacos/commit/f1609fa6793d374cffc04c05fa33a74076b252ad))
* separar arquivamento da situacao no filtro de reservas ([#266](https://github.com/uniespacos/uniespacos/issues/266)) ([8f180f0](https://github.com/uniespacos/uniespacos/commit/8f180f07237ada5910bede80a60dbe5497c3300f)), closes [#108](https://github.com/uniespacos/uniespacos/issues/108)
* sincroniza janela de semana no modal de detalhes de reserva ([#410](https://github.com/uniespacos/uniespacos/issues/410)) ([f2b5920](https://github.com/uniespacos/uniespacos/commit/f2b5920b36da6a13a438f0f785b8d91793cc2a0c))
* solving idor reserva authorization ([#253](https://github.com/uniespacos/uniespacos/issues/253)) ([4a59670](https://github.com/uniespacos/uniespacos/commit/4a59670a21d2b847f6ebce9d0d15586b08d8b676))
* tratar reserva arquivada como estado terminal na avaliação ([#284](https://github.com/uniespacos/uniespacos/issues/284)) ([3efe7a7](https://github.com/uniespacos/uniespacos/commit/3efe7a70abd657a58658c7b8874bfdedbf7f27f7)), closes [#265](https://github.com/uniespacos/uniespacos/issues/265)
* tratar sessão expirada em visita Inertia com reload completo ([#282](https://github.com/uniespacos/uniespacos/issues/282)) ([1af1aac](https://github.com/uniespacos/uniespacos/commit/1af1aacf0d98ed54d5f0007816c5a3de5d5cb7f9))
* **ui:** padronizar layouts, espaçamentos, regras pbac e dashboard do gestor ([#392](https://github.com/uniespacos/uniespacos/issues/392)) ([8449c2b](https://github.com/uniespacos/uniespacos/commit/8449c2b0d8e6775e87fd4a076f3fc869ae4fce63))


### Miscellaneous Chores

* backfill de changelog para mudanças escondidas em squash refactor ([#403](https://github.com/uniespacos/uniespacos/issues/403)) ([#404](https://github.com/uniespacos/uniespacos/issues/404)) ([9d79f9d](https://github.com/uniespacos/uniespacos/commit/9d79f9d4db64454c4f13014cc3c7813dc25ac412))
* **ci:** remover build de frontend órfão dos jobs de build da imagem ([#331](https://github.com/uniespacos/uniespacos/issues/331)) ([038c057](https://github.com/uniespacos/uniespacos/commit/038c0574fe345fded323ebdcfb0821456b23ba27))
* **develop:** release 1.3.0-rc.11 ([#254](https://github.com/uniespacos/uniespacos/issues/254)) ([07b1515](https://github.com/uniespacos/uniespacos/commit/07b15158dc5572710d88b007da3d6a6727665586))
* **develop:** release 1.3.0-rc.12 ([#257](https://github.com/uniespacos/uniespacos/issues/257)) ([6078b95](https://github.com/uniespacos/uniespacos/commit/6078b958314123c1baa948821f200f09159b534f))
* **develop:** release 1.3.0-rc.13 ([#259](https://github.com/uniespacos/uniespacos/issues/259)) ([f9d16b6](https://github.com/uniespacos/uniespacos/commit/f9d16b651bd1eb2a5952c550f2083532900bfb40))
* **develop:** release 1.3.0-rc.14 ([#262](https://github.com/uniespacos/uniespacos/issues/262)) ([592c1bb](https://github.com/uniespacos/uniespacos/commit/592c1bb09953d05836941948a0839d18b0c2a7a7))
* **develop:** release 1.3.0-rc.15 ([#264](https://github.com/uniespacos/uniespacos/issues/264)) ([12b0be9](https://github.com/uniespacos/uniespacos/commit/12b0be92a5a26443924eb732602295c3094e4bba))
* **develop:** release 1.3.0-rc.16 ([#267](https://github.com/uniespacos/uniespacos/issues/267)) ([990a705](https://github.com/uniespacos/uniespacos/commit/990a7059ecef460016d125d8cbeefc9e3effec5b))
* **develop:** release 1.3.0-rc.17 ([#269](https://github.com/uniespacos/uniespacos/issues/269)) ([918663f](https://github.com/uniespacos/uniespacos/commit/918663fdfb6fd4a957bfebae07a7b277f77a8269))
* **develop:** release 1.3.0-rc.18 ([#271](https://github.com/uniespacos/uniespacos/issues/271)) ([165e81c](https://github.com/uniespacos/uniespacos/commit/165e81c5438886163b63f12c7712050a0b4cb9d7))
* **develop:** release 1.3.0-rc.19 ([#274](https://github.com/uniespacos/uniespacos/issues/274)) ([3714b87](https://github.com/uniespacos/uniespacos/commit/3714b87c292acacf62455c758132b3641523fd35))
* **develop:** release 1.3.0-rc.20 ([#277](https://github.com/uniespacos/uniespacos/issues/277)) ([81ce246](https://github.com/uniespacos/uniespacos/commit/81ce246ef99177984556a418e8d9faa04059389b))
* **develop:** release 1.3.0-rc.21 ([#279](https://github.com/uniespacos/uniespacos/issues/279)) ([35b3915](https://github.com/uniespacos/uniespacos/commit/35b3915b2ae243c866f7c3c5c0db1dba2a11bad9))
* **develop:** release 1.3.0-rc.22 ([#281](https://github.com/uniespacos/uniespacos/issues/281)) ([ee79eb4](https://github.com/uniespacos/uniespacos/commit/ee79eb4346d67c6d608d4e4add070f36ed952b9a))
* **develop:** release 1.3.0-rc.23 ([#283](https://github.com/uniespacos/uniespacos/issues/283)) ([67fb347](https://github.com/uniespacos/uniespacos/commit/67fb347fb9e7eb7da0413b450e761d5c0aa33205))
* **develop:** release 1.3.0-rc.24 ([#285](https://github.com/uniespacos/uniespacos/issues/285)) ([88a2f16](https://github.com/uniespacos/uniespacos/commit/88a2f16b5da0c91271ff4fc4d3d7fd452790bab7))
* **develop:** release 1.3.0-rc.25 ([#289](https://github.com/uniespacos/uniespacos/issues/289)) ([075562e](https://github.com/uniespacos/uniespacos/commit/075562e3291e972bf8e4b7f02ea97f1bcb61f0fe))
* **develop:** release 1.3.0-rc.26 ([#292](https://github.com/uniespacos/uniespacos/issues/292)) ([51e0401](https://github.com/uniespacos/uniespacos/commit/51e0401822a185880ad5617da2a99cdc589eeddc))
* **develop:** release 1.3.0-rc.27 ([#294](https://github.com/uniespacos/uniespacos/issues/294)) ([358382a](https://github.com/uniespacos/uniespacos/commit/358382ad66f5d1049b0c02239c75b3496a0a563f))
* **develop:** release 1.3.0-rc.28 ([#296](https://github.com/uniespacos/uniespacos/issues/296)) ([5b838cd](https://github.com/uniespacos/uniespacos/commit/5b838cdbce1bcb42d177f3fc016cac1734c8cb9c))
* **develop:** release 1.3.0-rc.29 ([#300](https://github.com/uniespacos/uniespacos/issues/300)) ([9be032b](https://github.com/uniespacos/uniespacos/commit/9be032bbc1d7e96f3cb1416a98b7584b6d519cfc))
* **develop:** release 1.3.0-rc.30 ([#303](https://github.com/uniespacos/uniespacos/issues/303)) ([2a7c059](https://github.com/uniespacos/uniespacos/commit/2a7c05926b78c0df7a6471c3e98bc3686e2fba8c))
* **develop:** release 1.3.0-rc.31 ([#305](https://github.com/uniespacos/uniespacos/issues/305)) ([c74c634](https://github.com/uniespacos/uniespacos/commit/c74c634b819b0421452d40b98ae5f2eaa83a2833))
* **develop:** release 1.3.0-rc.32 ([#306](https://github.com/uniespacos/uniespacos/issues/306)) ([8a0f931](https://github.com/uniespacos/uniespacos/commit/8a0f9316d681a10b9424cfa6cc978d6ae186a489))
* **develop:** release 1.3.0-rc.33 ([#310](https://github.com/uniespacos/uniespacos/issues/310)) ([5759e32](https://github.com/uniespacos/uniespacos/commit/5759e323bdbd0f32a2fb8fe1df94289ab269e8bd))
* **develop:** release 1.3.0-rc.34 ([#312](https://github.com/uniespacos/uniespacos/issues/312)) ([3aa8099](https://github.com/uniespacos/uniespacos/commit/3aa8099b6a76086a37ad5b6483928dcb0b07ae77))
* **develop:** release 1.3.0-rc.35 ([#314](https://github.com/uniespacos/uniespacos/issues/314)) ([0b77f80](https://github.com/uniespacos/uniespacos/commit/0b77f800b0a9bc975e249b7e781161ced0398503))
* **develop:** release 1.3.0-rc.36 ([#317](https://github.com/uniespacos/uniespacos/issues/317)) ([6e0d676](https://github.com/uniespacos/uniespacos/commit/6e0d676df7d5b8671cd278b6465fbfdec8f94bcf))
* **develop:** release 1.3.0-rc.37 ([#319](https://github.com/uniespacos/uniespacos/issues/319)) ([bdcd71e](https://github.com/uniespacos/uniespacos/commit/bdcd71efdf30f1594708410477a5c6cbb29fb8ad))
* **develop:** release 1.3.0-rc.38 ([#320](https://github.com/uniespacos/uniespacos/issues/320)) ([aabdf77](https://github.com/uniespacos/uniespacos/commit/aabdf774cc1450f33e05355705f56cb316aee2b4))
* **develop:** release 1.3.0-rc.39 ([#324](https://github.com/uniespacos/uniespacos/issues/324)) ([3a87d43](https://github.com/uniespacos/uniespacos/commit/3a87d4321389d8563a5dceda8273d76800615cde))
* **develop:** release 1.3.0-rc.40 ([#327](https://github.com/uniespacos/uniespacos/issues/327)) ([5670531](https://github.com/uniespacos/uniespacos/commit/56705317379d72ae5ea1af091d7f3b97f31edc56))
* **develop:** release 1.3.0-rc.41 ([#330](https://github.com/uniespacos/uniespacos/issues/330)) ([a2ec6f2](https://github.com/uniespacos/uniespacos/commit/a2ec6f2346f70ac6871cebac52616711dbe6dc52))
* **develop:** release 1.3.0-rc.42 ([#332](https://github.com/uniespacos/uniespacos/issues/332)) ([e1f046a](https://github.com/uniespacos/uniespacos/commit/e1f046abc72dc332e66261205254c28f1d355f8f))
* **develop:** release 1.3.0-rc.43 ([#334](https://github.com/uniespacos/uniespacos/issues/334)) ([4cdebcc](https://github.com/uniespacos/uniespacos/commit/4cdebcc1840bdc6abf16eef01369ad83cea569f4))
* **develop:** release 1.3.0-rc.44 ([#336](https://github.com/uniespacos/uniespacos/issues/336)) ([25eb425](https://github.com/uniespacos/uniespacos/commit/25eb42521bfc5704a647b31fb06fe8f1fb08a0e4))
* **develop:** release 1.3.0-rc.45 ([#339](https://github.com/uniespacos/uniespacos/issues/339)) ([854bf76](https://github.com/uniespacos/uniespacos/commit/854bf7675eed36aa23956e7b7cf6b5d6f6bd4662))
* **develop:** release 1.3.0-rc.46 ([#342](https://github.com/uniespacos/uniespacos/issues/342)) ([cc94670](https://github.com/uniespacos/uniespacos/commit/cc94670241d2bca30b88a1ab6f9d2932db470975))
* **develop:** release 1.3.0-rc.47 ([#345](https://github.com/uniespacos/uniespacos/issues/345)) ([ee11d43](https://github.com/uniespacos/uniespacos/commit/ee11d43970d417f86409f62c1c0cb852b0d70a28))
* **develop:** release 1.3.0-rc.48 ([#348](https://github.com/uniespacos/uniespacos/issues/348)) ([2098e5d](https://github.com/uniespacos/uniespacos/commit/2098e5dcad5df3ef068716bd4fb7939adaaf1880))
* **develop:** release 1.3.0-rc.49 ([#350](https://github.com/uniespacos/uniespacos/issues/350)) ([6cdd82b](https://github.com/uniespacos/uniespacos/commit/6cdd82bed3c781bbf01e16578fe862c4d0ae2e51))
* **develop:** release 1.3.0-rc.50 ([#354](https://github.com/uniespacos/uniespacos/issues/354)) ([e46be09](https://github.com/uniespacos/uniespacos/commit/e46be09707aea8986a6182c821ad7ea00942e6e2))
* **develop:** release 1.3.0-rc.51 ([#356](https://github.com/uniespacos/uniespacos/issues/356)) ([946df06](https://github.com/uniespacos/uniespacos/commit/946df06d1931e34928bacc9893b6df0274a16a4c))
* **develop:** release 1.3.0-rc.52 ([#358](https://github.com/uniespacos/uniespacos/issues/358)) ([2383027](https://github.com/uniespacos/uniespacos/commit/238302759feb828c293e52108a86209493f9c635))
* **develop:** release 1.3.0-rc.53 ([#360](https://github.com/uniespacos/uniespacos/issues/360)) ([9d1ce3f](https://github.com/uniespacos/uniespacos/commit/9d1ce3f8f145d5daf80087ca83e9344182ab5477))
* **develop:** release 1.3.0-rc.54 ([#362](https://github.com/uniespacos/uniespacos/issues/362)) ([2412fc5](https://github.com/uniespacos/uniespacos/commit/2412fc52cbe5a252b4a826fa574023d62cc7b094))
* **develop:** release 1.3.0-rc.55 ([#364](https://github.com/uniespacos/uniespacos/issues/364)) ([d955d29](https://github.com/uniespacos/uniespacos/commit/d955d29c1ea1091625e07e872562f2847b3c322e))
* **develop:** release 1.3.0-rc.56 ([#366](https://github.com/uniespacos/uniespacos/issues/366)) ([258d4a7](https://github.com/uniespacos/uniespacos/commit/258d4a760cc731080294df0d314239452ebb0822))
* **develop:** release 1.3.0-rc.57 ([#368](https://github.com/uniespacos/uniespacos/issues/368)) ([80809eb](https://github.com/uniespacos/uniespacos/commit/80809eba4a17da5c61158fb4417cc399caa85fc2))
* **develop:** release 1.3.0-rc.58 ([#370](https://github.com/uniespacos/uniespacos/issues/370)) ([a6d44dd](https://github.com/uniespacos/uniespacos/commit/a6d44dd9e2f8b6b88118209bd5c0b3bb2c50d52a))
* **develop:** release 1.3.0-rc.59 ([#372](https://github.com/uniespacos/uniespacos/issues/372)) ([affd786](https://github.com/uniespacos/uniespacos/commit/affd786c78b430f4a43f0b5b3bfa26b537ca5ed0))
* **develop:** release 1.3.0-rc.60 ([#376](https://github.com/uniespacos/uniespacos/issues/376)) ([226e61e](https://github.com/uniespacos/uniespacos/commit/226e61e079d5ce194ee68b8dff06e4c5c79a814c))
* **develop:** release 1.3.0-rc.61 ([#378](https://github.com/uniespacos/uniespacos/issues/378)) ([7b6c162](https://github.com/uniespacos/uniespacos/commit/7b6c162af2773347b6f98fdd7443e213a06815c0))
* **develop:** release 1.3.0-rc.62 ([#380](https://github.com/uniespacos/uniespacos/issues/380)) ([1d604f8](https://github.com/uniespacos/uniespacos/commit/1d604f840ee541239dce1d9c9412d207080f311e))
* **develop:** release 1.3.0-rc.63 ([#382](https://github.com/uniespacos/uniespacos/issues/382)) ([6c593ed](https://github.com/uniespacos/uniespacos/commit/6c593ed636341b1b65bad1bad7710457a59b3229))
* **develop:** release 1.3.0-rc.64 ([#384](https://github.com/uniespacos/uniespacos/issues/384)) ([0475f6e](https://github.com/uniespacos/uniespacos/commit/0475f6ec715c9eeef692a86a67a761925e72042f))
* **develop:** release 1.3.0-rc.65 ([#387](https://github.com/uniespacos/uniespacos/issues/387)) ([a05ae70](https://github.com/uniespacos/uniespacos/commit/a05ae70213d9816bc91d0c4fdba66553aa0f31d6))
* **develop:** release 1.3.0-rc.66 ([#389](https://github.com/uniespacos/uniespacos/issues/389)) ([167136e](https://github.com/uniespacos/uniespacos/commit/167136e39200b9c09991182b79aae67dde8c6b1a))
* **develop:** release 1.3.0-rc.67 ([#391](https://github.com/uniespacos/uniespacos/issues/391)) ([2713ab3](https://github.com/uniespacos/uniespacos/commit/2713ab33769d03b87b485b7678e1e924c72da1af))
* **develop:** release 1.3.0-rc.68 ([#393](https://github.com/uniespacos/uniespacos/issues/393)) ([ebc343c](https://github.com/uniespacos/uniespacos/commit/ebc343cad3f6993175e75951e99cd1580c45c4cc))
* **develop:** release 1.3.0-rc.69 ([#396](https://github.com/uniespacos/uniespacos/issues/396)) ([90232b4](https://github.com/uniespacos/uniespacos/commit/90232b4e5ab99a90be329a9b5cc5634eb4208dc5))
* **develop:** release 1.3.0-rc.70 ([#400](https://github.com/uniespacos/uniespacos/issues/400)) ([4c5179a](https://github.com/uniespacos/uniespacos/commit/4c5179a68fa912041e8e47a87c98b425ab98fa15))
* **develop:** release 1.3.0-rc.71 ([#402](https://github.com/uniespacos/uniespacos/issues/402)) ([0306320](https://github.com/uniespacos/uniespacos/commit/030632046413873b382bd16f760a44746262692a))
* **develop:** release 1.3.0-rc.72 ([#405](https://github.com/uniespacos/uniespacos/issues/405)) ([2d10c46](https://github.com/uniespacos/uniespacos/commit/2d10c461b2867cb048390efa5d1e6c056ca10200))
* **develop:** release 1.3.0-rc.73 ([#407](https://github.com/uniespacos/uniespacos/issues/407)) ([e8d6edd](https://github.com/uniespacos/uniespacos/commit/e8d6edd7e531727a56fc521babc4f9739b1b6890))
* **develop:** release 1.3.0-rc.74 ([#409](https://github.com/uniespacos/uniespacos/issues/409)) ([35c0536](https://github.com/uniespacos/uniespacos/commit/35c05366cd425374bf0724b18208aa53f548d905))
* **develop:** release 1.3.0-rc.75 ([#411](https://github.com/uniespacos/uniespacos/issues/411)) ([37180b5](https://github.com/uniespacos/uniespacos/commit/37180b5caa8ce7fdb35fc9667ea04e7026dac32e))
* **develop:** release 1.3.0-rc.76 ([#413](https://github.com/uniespacos/uniespacos/issues/413)) ([c7f2762](https://github.com/uniespacos/uniespacos/commit/c7f2762e8f09533a3a1a4244241d0e4d4bde9b0c))
* **develop:** release 1.3.0-rc.77 ([#416](https://github.com/uniespacos/uniespacos/issues/416)) ([2b6daef](https://github.com/uniespacos/uniespacos/commit/2b6daef482aab2c9ff9927145b6f54d94373ce04))
* **develop:** release 1.3.0-rc.78 ([#418](https://github.com/uniespacos/uniespacos/issues/418)) ([be5a808](https://github.com/uniespacos/uniespacos/commit/be5a80881c1e802678e4d57951760446104a2a00))
* **develop:** release 1.3.0-rc.79 ([#420](https://github.com/uniespacos/uniespacos/issues/420)) ([8a75a29](https://github.com/uniespacos/uniespacos/commit/8a75a299ec18eec7a1fbe7faa61811c946bd546d))
* **develop:** release 1.3.0-rc.80 ([#423](https://github.com/uniespacos/uniespacos/issues/423)) ([4704f4e](https://github.com/uniespacos/uniespacos/commit/4704f4e54c6985be6a35ab1661f3f8182cef1a82))
* **develop:** release 1.3.0-rc.81 ([#425](https://github.com/uniespacos/uniespacos/issues/425)) ([368b0c7](https://github.com/uniespacos/uniespacos/commit/368b0c76152b2c29f8dcdbb1418c7f203c275887))
* **develop:** release 1.3.0-rc.82 ([#428](https://github.com/uniespacos/uniespacos/issues/428)) ([bfdc4cd](https://github.com/uniespacos/uniespacos/commit/bfdc4cda6c2564fd4e1723affe290d438cf82864))
* **develop:** release 1.3.0-rc.83 ([e4bf0ad](https://github.com/uniespacos/uniespacos/commit/e4bf0adacc566bc40c472524fc9abfe5150cfc6c))
* **develop:** release 1.3.0-rc.83 ([e1ef689](https://github.com/uniespacos/uniespacos/commit/e1ef689e08979c4f376b3a8b5932778236164884))
* elevar rigor de lint/análise estática e proibir comentário inline redundante ([#288](https://github.com/uniespacos/uniespacos/issues/288)) ([983277a](https://github.com/uniespacos/uniespacos/commit/983277ab7e561b9f96710393e3a8b1e1000579fc))
* executar fase 1 de fundacao configuracao e clean code ([#371](https://github.com/uniespacos/uniespacos/issues/371)) ([a678b2a](https://github.com/uniespacos/uniespacos/commit/a678b2a7246f8b04b5c1701d10e57c59c4b9f9bd))
* **frontend:** modernizar ecossistema para react 19, tailwind v4 e sanear eslint ([#377](https://github.com/uniespacos/uniespacos/issues/377)) ([edca903](https://github.com/uniespacos/uniespacos/commit/edca9038477f7962ac15e7dbc5bf8380b329e698))
* remover comentarios do codigo ([#363](https://github.com/uniespacos/uniespacos/issues/363)) ([c81951f](https://github.com/uniespacos/uniespacos/commit/c81951fdef77135d40bbc9631f0766d1a2f2eb9b))
* remover documentação morta e duplicada ([#293](https://github.com/uniespacos/uniespacos/issues/293)) ([55399fc](https://github.com/uniespacos/uniespacos/commit/55399fcc3d6974f3c913b1b37f4302afc20439a0))
* reorganizar .env.example e documentar secrets de deploy ([#295](https://github.com/uniespacos/uniespacos/issues/295)) ([466f550](https://github.com/uniespacos/uniespacos/commit/466f5502794bc75524e2841f528461434a534d2c))
* sincronizar main em develop após release 1.3.0 ([179235e](https://github.com/uniespacos/uniespacos/commit/179235e572255342c75c512d301effd1c4430c03))
* sincronizar main em develop após release 1.3.0 ([#427](https://github.com/uniespacos/uniespacos/issues/427)) ([d51546b](https://github.com/uniespacos/uniespacos/commit/d51546b3c00348af4792e04349ef27f1685208e8))

## [1.3.0-rc.83](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.82...v1.3.0-rc.83) (2026-09-28)


### Bug Fixes

* corrigir testes com datas fixas que venceram ([3b7dc13](https://github.com/uniespacos/uniespacos/commit/3b7dc1318487eec4c3d9131c78c2bd0bc6a39840))
* corrigir testes com datas fixas que venceram ([3acca62](https://github.com/uniespacos/uniespacos/commit/3acca6205d1e581b2a201d27237c6e74f0ab0952))

## [1.3.0-rc.82](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.81...v1.3.0-rc.82) (2026-09-28)


### Miscellaneous Chores

* sincronizar main em develop após release 1.3.0 ([179235e](https://github.com/uniespacos/uniespacos/commit/179235e572255342c75c512d301effd1c4430c03))
* sincronizar main em develop após release 1.3.0 ([#427](https://github.com/uniespacos/uniespacos/issues/427)) ([d51546b](https://github.com/uniespacos/uniespacos/commit/d51546b3c00348af4792e04349ef27f1685208e8))

## [1.3.0](https://github.com/uniespacos/uniespacos/compare/v1.2.3...v1.3.0) (2026-08-20)


### Features

* add new features to main ([#251](https://github.com/uniespacos/uniespacos/issues/251)) ([80c4fee](https://github.com/uniespacos/uniespacos/commit/80c4fee8b82996a5fa08a11da5b1c7a030c043fd))

## [1.3.0-rc.81](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.80...v1.3.0-rc.81) (2026-09-02)


### Bug Fixes

* corrigir crash de tooltip com labels dinâmicos em gráficos de relatório ([#424](https://github.com/uniespacos/uniespacos/issues/424)) ([178a043](https://github.com/uniespacos/uniespacos/commit/178a04372631264a0c4ca19b9ebaa0190bfbe3c1))

## [1.3.0-rc.80](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.79...v1.3.0-rc.80) (2026-09-02)


### Bug Fixes

* consolidar 6 fases do plano de qualidade e conformidade (2026-09-01) ([#422](https://github.com/uniespacos/uniespacos/issues/422)) ([d6fd3a6](https://github.com/uniespacos/uniespacos/commit/d6fd3a67f49edaf44a390c26ad89030367e21a7a))

## [1.3.0-rc.79](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.78...v1.3.0-rc.79) (2026-09-01)


### Features

* redesign completo de UX e acessibilidade nas telas de autenticação ([#419](https://github.com/uniespacos/uniespacos/issues/419)) ([8330208](https://github.com/uniespacos/uniespacos/commit/8330208138e28099a61d4fd0a151c0810021a55c))

## [1.3.0-rc.78](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.77...v1.3.0-rc.78) (2026-09-01)


### Bug Fixes

* reestiliza tela de login com logo oficial e tema light como padrão ([#417](https://github.com/uniespacos/uniespacos/issues/417)) ([d9fe992](https://github.com/uniespacos/uniespacos/commit/d9fe992ae08e2689b2212a2e155998bbcd314281))

## [1.3.0-rc.77](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.76...v1.3.0-rc.77) (2026-09-01)


### Bug Fixes

* corrige drawer mobile e reusa card canônico de reserva no dashboard ([#415](https://github.com/uniespacos/uniespacos/issues/415)) ([8f6c7d5](https://github.com/uniespacos/uniespacos/commit/8f6c7d5fa634f2279ab845229f1e3560db5fdff3))

## [1.3.0-rc.76](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.75...v1.3.0-rc.76) (2026-08-30)


### Bug Fixes

* horários no calendário mobile de avaliação + redesign de UX ([#414](https://github.com/uniespacos/uniespacos/issues/414)) ([caa87af](https://github.com/uniespacos/uniespacos/commit/caa87af64c449353b69aad9cce9c6f5b7c58ae4d))
* melhorias de usabilidade e responsividade mobile ([#412](https://github.com/uniespacos/uniespacos/issues/412)) ([36dd2b6](https://github.com/uniespacos/uniespacos/commit/36dd2b633d1040adb078b1eac3ac57c434ad4708))

## [1.3.0-rc.75](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.74...v1.3.0-rc.75) (2026-08-30)


### Bug Fixes

* sincroniza janela de semana no modal de detalhes de reserva ([#410](https://github.com/uniespacos/uniespacos/issues/410)) ([f2b5920](https://github.com/uniespacos/uniespacos/commit/f2b5920b36da6a13a438f0f785b8d91793cc2a0c))

## [1.3.0-rc.74](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.73...v1.3.0-rc.74) (2026-08-30)


### Bug Fixes

* escopa contagens de Horario por agenda em ReservaConcorrenciaTest ([#408](https://github.com/uniespacos/uniespacos/issues/408)) ([808c210](https://github.com/uniespacos/uniespacos/commit/808c2104fd012056957c3f34867f4b5339aa5e67))

## [1.3.0-rc.73](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.72...v1.3.0-rc.73) (2026-08-30)


### Bug Fixes

* reforca validacao de conflitos, lock de concorrencia e datas em reservas ([#406](https://github.com/uniespacos/uniespacos/issues/406)) ([96f8dc1](https://github.com/uniespacos/uniespacos/commit/96f8dc1c742b2abcd1d0f1ec612de1411d4f108f))

## [1.3.0-rc.72](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.71...v1.3.0-rc.72) (2026-08-29)


### Miscellaneous Chores

* backfill de changelog para mudanças escondidas em squash refactor ([#403](https://github.com/uniespacos/uniespacos/issues/403)) ([#404](https://github.com/uniespacos/uniespacos/issues/404)) ([9d79f9d](https://github.com/uniespacos/uniespacos/commit/9d79f9d4db64454c4f13014cc3c7813dc25ac412))

## [1.3.0-rc.71](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.70...v1.3.0-rc.71) (2026-08-27)


### Bug Fixes

* consolida melhorias pendentes das fases 00-05 (frontend) ([#401](https://github.com/uniespacos/uniespacos/issues/401)) ([d3749a7](https://github.com/uniespacos/uniespacos/commit/d3749a750c70ce62ff24422dd93ea4bf7af043a8))

## [1.3.0-rc.70](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.69...v1.3.0-rc.70) (2026-08-27)


### Bug Fixes

* rebalancear hierarquia visual de ações destrutivas (Fases 1+2) ([#399](https://github.com/uniespacos/uniespacos/issues/399)) ([cf7b7b7](https://github.com/uniespacos/uniespacos/commit/cf7b7b769fd94eb091fd9622cb4041289e249153))

## [1.3.0-rc.69](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.68...v1.3.0-rc.69) (2026-08-26)


### Bug Fixes

* **agentes:** corrigir estrutura de i18n ficticia e ambiguidade de PR em planner/frontend/master ([#395](https://github.com/uniespacos/uniespacos/issues/395)) ([f5b8fce](https://github.com/uniespacos/uniespacos/commit/f5b8fce28729ce6f73fcef66008d23b4915ff418))

## [1.3.0-rc.68](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.67...v1.3.0-rc.68) (2026-08-26)


### Bug Fixes

* **ui:** padronizar layouts, espaçamentos, regras pbac e dashboard do gestor ([#392](https://github.com/uniespacos/uniespacos/issues/392)) ([8449c2b](https://github.com/uniespacos/uniespacos/commit/8449c2b0d8e6775e87fd4a076f3fc869ae4fce63))

## [1.3.0-rc.67](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.66...v1.3.0-rc.67) (2026-08-25)


### Features

* implementar contratos tipados ssot, arquitetura de i18n e testes de sincronizacao ([#390](https://github.com/uniespacos/uniespacos/issues/390)) ([8650cb9](https://github.com/uniespacos/uniespacos/commit/8650cb9dfe1d817cce535a3f0570a2f4567c5f80))

## [1.3.0-rc.66](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.65...v1.3.0-rc.66) (2026-08-25)


### Bug Fixes

* **lint:** ajustar quebra de linha com pint em InstitucionalRelatoriosTest ([#388](https://github.com/uniespacos/uniespacos/issues/388)) ([a11737d](https://github.com/uniespacos/uniespacos/commit/a11737d2edcd8c26ce65fffb22db2a05b193117b))

## [1.3.0-rc.65](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.64...v1.3.0-rc.65) (2026-08-25)


### Features

* modernizar telas de autenticacao com splitlayout institucional e medidor de forca de senha ([#386](https://github.com/uniespacos/uniespacos/issues/386)) ([cba4515](https://github.com/uniespacos/uniespacos/commit/cba45157b9a3237439c95be04e2703554927ed0c))

## [1.3.0-rc.64](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.63...v1.3.0-rc.64) (2026-08-25)


### Bug Fixes

* **ci:** incluir globais de node e jest para __mocks__ no eslint.config.js ([#383](https://github.com/uniespacos/uniespacos/issues/383)) ([b5eb0b5](https://github.com/uniespacos/uniespacos/commit/b5eb0b5f7cdc7d4579b0ec3aca40f285b4692546))

## [1.3.0-rc.63](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.62...v1.3.0-rc.63) (2026-08-25)


### Bug Fixes

* **ci:** corrigir tipagem e podar supressoes de eslint para cicd staging ([#381](https://github.com/uniespacos/uniespacos/issues/381)) ([ffb522e](https://github.com/uniespacos/uniespacos/commit/ffb522ec8a8edc64f4522dc21e3cefea9c6cf010))

## [1.3.0-rc.62](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.61...v1.3.0-rc.62) (2026-08-25)


### Features

* **design:** modernização de design system, eficiência mobile e theming catppuccin ([#379](https://github.com/uniespacos/uniespacos/issues/379)) ([6543e72](https://github.com/uniespacos/uniespacos/commit/6543e7268f0579e6cb990ebb75e1d1ce9117a89a))

## [1.3.0-rc.61](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.60...v1.3.0-rc.61) (2026-08-24)


### Miscellaneous Chores

* **frontend:** modernizar ecossistema para react 19, tailwind v4 e sanear eslint ([#377](https://github.com/uniespacos/uniespacos/issues/377)) ([edca903](https://github.com/uniespacos/uniespacos/commit/edca9038477f7962ac15e7dbc5bf8380b329e698))

## [1.3.0-rc.60](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.59...v1.3.0-rc.60) (2026-08-24)


### Features

* **frontend:** harmonização arquitetural e atomic design (fase 4) ([#374](https://github.com/uniespacos/uniespacos/issues/374)) ([15402fc](https://github.com/uniespacos/uniespacos/commit/15402fcc1cd1332cd7a4b27f83e6aa92ebba70d6))

## [1.3.0-rc.59](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.58...v1.3.0-rc.59) (2026-08-24)


### Miscellaneous Chores

* executar fase 1 de fundacao configuracao e clean code ([#371](https://github.com/uniespacos/uniespacos/issues/371)) ([a678b2a](https://github.com/uniespacos/uniespacos/commit/a678b2a7246f8b04b5c1701d10e57c59c4b9f9bd))

## [1.3.0-rc.58](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.57...v1.3.0-rc.58) (2026-08-24)


### Bug Fixes

* padronizacao no frontend, atomic design, tokens semanticos e busca debounced ([#369](https://github.com/uniespacos/uniespacos/issues/369)) ([9d19d8e](https://github.com/uniespacos/uniespacos/commit/9d19d8ecf13258736896d4ae6a0eb2b1157f19b4))

## [1.3.0-rc.57](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.56...v1.3.0-rc.57) (2026-08-24)


### Bug Fixes

* integridade arquitetural no backend, payload sob demanda de setores e adocao de enums ([#367](https://github.com/uniespacos/uniespacos/issues/367)) ([41702c7](https://github.com/uniespacos/uniespacos/commit/41702c7e6fc4218794a803f42ebf4b7b96a5b825))

## [1.3.0-rc.56](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.55...v1.3.0-rc.56) (2026-08-24)


### Bug Fixes

* autorizacao em roles, try-catch em notificacoes e correcao de estado no seletor de instituicao ([#365](https://github.com/uniespacos/uniespacos/issues/365)) ([171f5f7](https://github.com/uniespacos/uniespacos/commit/171f5f7d7aa4604882d5d8f6e89681301ee6049d))

## [1.3.0-rc.55](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.54...v1.3.0-rc.55) (2026-08-24)


### Miscellaneous Chores

* remover comentarios do codigo ([#363](https://github.com/uniespacos/uniespacos/issues/363)) ([c81951f](https://github.com/uniespacos/uniespacos/commit/c81951fdef77135d40bbc9631f0766d1a2f2eb9b))

## [1.3.0-rc.54](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.53...v1.3.0-rc.54) (2026-08-24)


### Bug Fixes

* fase 2 da auditoria de codigo ([#361](https://github.com/uniespacos/uniespacos/issues/361)) ([5d4e08f](https://github.com/uniespacos/uniespacos/commit/5d4e08f09bb9c828a11264f295c620f51de8b956))

## [1.3.0-rc.53](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.52...v1.3.0-rc.53) (2026-08-24)


### Bug Fixes

* auditoria no codigo e padroes arquiteturais ([#359](https://github.com/uniespacos/uniespacos/issues/359)) ([7ecd6f7](https://github.com/uniespacos/uniespacos/commit/7ecd6f72f077ab8d263e94ad35e1f1b6da5ba214))

## [1.3.0-rc.52](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.51...v1.3.0-rc.52) (2026-08-23)


### Bug Fixes

* excluir arquivos de teste do glob de páginas do Vite ([#357](https://github.com/uniespacos/uniespacos/issues/357)) ([c617533](https://github.com/uniespacos/uniespacos/commit/c617533b60684ff450e2f9e4f2f8a0881da86020))

## [1.3.0-rc.51](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.50...v1.3.0-rc.51) (2026-08-23)


### Features

* [#106](https://github.com/uniespacos/uniespacos/issues/106) — dia da semana nos headers de turno ([#323](https://github.com/uniespacos/uniespacos/issues/323)) ([c52b4e7](https://github.com/uniespacos/uniespacos/commit/c52b4e7cc226e0edee16991c2d0251aac36a3a7b))
* acompanhamento em tempo real de reservas na agenda do espaço ([9f00dec](https://github.com/uniespacos/uniespacos/commit/9f00decc9a842b2e831c4e1440dddf0a0fb6d189))
* add agent infrastructure, project documentation, and development conventions for UniEspaços ([#333](https://github.com/uniespacos/uniespacos/issues/333)) ([aac8dbf](https://github.com/uniespacos/uniespacos/commit/aac8dbf1b1d9278ed0c70e73da2f738b13faf4f7))
* add bloco de horarios corretos ([572b8f6](https://github.com/uniespacos/uniespacos/commit/572b8f6cd8ea35b63f88f57b983f399b11d22499))
* add botão para navegar para semana atual ([7b14d27](https://github.com/uniespacos/uniespacos/commit/7b14d2714c888655c8717d16f92b7a439d96a030))
* add descricao ao espaco ([94809c3](https://github.com/uniespacos/uniespacos/commit/94809c33456a2a6ff82790bf7c180a77903a6dff))
* add favicon ([bc4f51b](https://github.com/uniespacos/uniespacos/commit/bc4f51bccf0eeee399f1b12a3b6330df7e0690b5))
* add favicon ([9640155](https://github.com/uniespacos/uniespacos/commit/964015524f7f7de9562131fb066c20fac2852838))
* add multi-stage production Dockerfile for PHP-FPM with frontend asset build ([63e0d31](https://github.com/uniespacos/uniespacos/commit/63e0d31c4e0dc67c0dbf5ef67f8b79975b0239e6))
* add Portainer deployment workflow ([2a353f1](https://github.com/uniespacos/uniespacos/commit/2a353f1d0a8dd1324d4f5383fcc5c490ce502436))
* add unidade_id e modulo_id as interfaces ([59dde78](https://github.com/uniespacos/uniespacos/commit/59dde7895588b33942f5346882782e4a68897e63))
* Add UniEspaços DevOps specialist skill documentation ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços DevOps specialist skill documentation ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Add UniEspaços documentation updater skill documentation ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços documentation updater skill documentation ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Add UniEspaços full-stack developer skill documentation ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços full-stack developer skill documentation ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* adequando telas para nova logica, e componentizando AgendaEspaço ([8da6520](https://github.com/uniespacos/uniespacos/commit/8da652022b6800291939107f7c21557c8e710ba3))
* adicionando campos a tabela reservas e corrigindo models ([8a8aa5a](https://github.com/uniespacos/uniespacos/commit/8a8aa5aab36609af38a4bd46c80940be6426f30f))
* adicionando políticas de acesso para usuários e postagens, e implementando navegação baseada em permissões ([5ce0f0b](https://github.com/uniespacos/uniespacos/commit/5ce0f0bdfc458a5606d40b1c68a3a1996e4415c4))
* adicionar arquivo de ambiente ao serviço web no compose.prod.yml ([f3468bb](https://github.com/uniespacos/uniespacos/commit/f3468bb47ad6305bab48471d526a2d0134b91dfb))
* adicionar arquivo Favoritos.tsx para gerenciamento de espaços favoritos ([3bff9f5](https://github.com/uniespacos/uniespacos/commit/3bff9f54c357a1485aa51acee49b77837d9ea9be))
* adicionar configuração de ambiente e workflows para construção e publicação de imagens Docker ([0397b49](https://github.com/uniespacos/uniespacos/commit/0397b496d134d87823f59446dea395986117e167))
* adicionar configuração de ambiente para Docker Compose e criar arquivo stack.env ([5e0242f](https://github.com/uniespacos/uniespacos/commit/5e0242fa42fd72ccce183191df39472602850c99))
* adicionar configuração do Xdebug e melhorar o ambiente de desenvolvimento ([86c9b15](https://github.com/uniespacos/uniespacos/commit/86c9b152355d185eb526adac72df72de040807c2))
* adicionar configurações de segurança para cookies de sessão ([73fe20a](https://github.com/uniespacos/uniespacos/commit/73fe20a5d636c89af40a5f1b358ea79a83946e81))
* adicionar diretrizes de segurança para UniEspaços e melhorar responsividade do componente Agenda ([#121](https://github.com/uniespacos/uniespacos/issues/121)) ([70e4f43](https://github.com/uniespacos/uniespacos/commit/70e4f435454d3727391a80aed245ec4f95d4f980))
* adicionar documentação para a habilidade de especialista em DevOps do UniEspaços ([62117d1](https://github.com/uniespacos/uniespacos/commit/62117d10e2cda355fbf86f1e2d603c378e675ca0))
* adicionar geração de certificados SSL auto-assinados e ajustar healthcheck do PostgreSQL ([b124683](https://github.com/uniespacos/uniespacos/commit/b124683b2cd79972f591b8259c18c8242064d569))
* adicionar gerenciamento de permissões no sidebar ([a5ff957](https://github.com/uniespacos/uniespacos/commit/a5ff957088ae0cbbf73308716ec342ccd1c5f1f8))
* adicionar package-lock.json ao .gitignore ([11d54a2](https://github.com/uniespacos/uniespacos/commit/11d54a234813c55f4488f648c78e8a2f4badc4d0))
* adicionar rotas para favoritar e desfavoritar espaços ([5d9663a](https://github.com/uniespacos/uniespacos/commit/5d9663ac373d118bf770c8d883e16db0c5ce95c8))
* adicionar seção de licença ao README e incluir arquivo LICENSE ([3cbbc66](https://github.com/uniespacos/uniespacos/commit/3cbbc660023856ed44d2f37a487c2cdcc50d6d50))
* adicionar variáveis WEB_PORT e WEB_PORT_SSL ao ambiente e atualizar compose.prod.yml para usá-las ([3023360](https://github.com/uniespacos/uniespacos/commit/30233601a52ec75ae58c27f4700ea2f0b29fcb23))
* adicionar verificação de prontidão do banco de dados Postgres no pipeline CI ([ffcc503](https://github.com/uniespacos/uniespacos/commit/ffcc5034166409199dca6f7b9fd724e457dd97d0))
* adicionar verificação de saúde ao worker de fila no Docker Compose ([dc96778](https://github.com/uniespacos/uniespacos/commit/dc967784c8174dfdd603c60c738e9b9498085f76))
* adicionar worker de fila ao Docker Compose e ajustar formatação do serviço adminer ([068a4c7](https://github.com/uniespacos/uniespacos/commit/068a4c74cca0376173ededb932fdf98a981d9fe9))
* adicionar workflow de validação de configuração de produção e ajustes no Docker Compose ([18d5588](https://github.com/uniespacos/uniespacos/commit/18d55888c24efdf34baaa35505a59d2ce146501e))
* alterando migrations e seeders ([6eb1cc2](https://github.com/uniespacos/uniespacos/commit/6eb1cc250410f8e5c43fc28a138e5979f612bd90))
* alterando readme.md ([5ecc002](https://github.com/uniespacos/uniespacos/commit/5ecc002a40e9edf2ce9df3c9dbb1b4ed6f98f8a6))
* alterando readme.md ([3641c27](https://github.com/uniespacos/uniespacos/commit/3641c27d656fabdf1b61b5c14cc8bdfd13da1d5c))
* alterando readme.md ([0605603](https://github.com/uniespacos/uniespacos/commit/060560325eb0389ee388385f2176a430cee1b609))
* alterando readme.md ([6623e01](https://github.com/uniespacos/uniespacos/commit/6623e012c60c9c336023e3a757ff9e79ca8072fb))
* alterando readme.md ([2c23936](https://github.com/uniespacos/uniespacos/commit/2c23936b8b9e0d88e2b0cae09a193e5d098cdb98))
* alterando readme.md ([0092eba](https://github.com/uniespacos/uniespacos/commit/0092ebaf0b770e128e0b6262d175927edf338483))
* aprimorar ambiente de desenvolvimento com Docker e scripts de inicialização ([29d1d6a](https://github.com/uniespacos/uniespacos/commit/29d1d6a371c66e612dad5191dd947b6b084b1d42))
* aprimorar geração e verificação de certificados SSL no workflow de produção ([a00882a](https://github.com/uniespacos/uniespacos/commit/a00882a0fd60cf968b189e5fe011a706170b86ec))
* aprimorar verificação e geração de certificados SSL no workflow de produção ([3dd4233](https://github.com/uniespacos/uniespacos/commit/3dd42333852d0fd3229b323af1e1054e266a17d2))
* atualizando login e registro ([8de3c49](https://github.com/uniespacos/uniespacos/commit/8de3c49c7294126c5cde625d6ac5844358d7105a))
* atualizando nome de arquivos para PascalCase ([2984ee2](https://github.com/uniespacos/uniespacos/commit/2984ee28f63064f002064b87803f84f9762ed284))
* atualizar botão de cadastro de espaço para usar componente estilizado ([f55c444](https://github.com/uniespacos/uniespacos/commit/f55c4445f8e8df67e712aed67d3f98cf6e847f4b))
* atualizar caminhos do Dockerfile para usar variável PORTAINER_PATH ([c94d311](https://github.com/uniespacos/uniespacos/commit/c94d311b752605c7449fc7cfe086f4ccbc2d9f23))
* atualizar comentários e traduções no EspacoController ([9e46bd6](https://github.com/uniespacos/uniespacos/commit/9e46bd6711e33c782b6d6110f5aa42cca9f2bcf1))
* atualizar geração de certificados SSL e ajustar healthcheck do PostgreSQL ([a875be4](https://github.com/uniespacos/uniespacos/commit/a875be432ab11856327b31dc454da8058f389110))
* atualizar ícone e título do menu para gerenciamento de usuários ([3dc3591](https://github.com/uniespacos/uniespacos/commit/3dc3591fe47e19ec2acf088423dd33630bca244e))
* atualizar versões das dependências date-fns, react e react-dom ([b8254f0](https://github.com/uniespacos/uniespacos/commit/b8254f050a53f72b4c27fd3a7d13f88925cfba34))
* **auth:** add Role model with is_system deletion guard ([d9a03ee](https://github.com/uniespacos/uniespacos/commit/d9a03ee0fd984ff4cdbdf4cfe8f93a416320e9e4))
* auto-reload da agenda para qualquer usuário (GAP-11, fase 1) ([#326](https://github.com/uniespacos/uniespacos/issues/326)) ([f9c03af](https://github.com/uniespacos/uniespacos/commit/f9c03aff9698a463619b77effac850ebb5ffa135))
* **ci:** adicionar backup de banco de dados e configuração de Nginx … ([#61](https://github.com/uniespacos/uniespacos/issues/61)) ([88000d2](https://github.com/uniespacos/uniespacos/commit/88000d2c16aafecb4daaddd5cd1a427b7b6263d4))
* **ci:** adicionar backup de banco de dados e configuração de Nginx para produção ([5b55494](https://github.com/uniespacos/uniespacos/commit/5b554944c6a9e169fe2c2331f4e2f40aab24838a))
* **ci:** adicionar instalação de dependências do Node e execução de testes frontend no workflow CI/CD ([3992f64](https://github.com/uniespacos/uniespacos/commit/3992f64c2cbc623e34928506ef709f36bbe6b960))
* **ci:** atualizar configuração do SSH para usar chave Ed25519 e adicionar verbosidade ao comando SSH ([d0806db](https://github.com/uniespacos/uniespacos/commit/d0806db730c17f428d5da9795fa8c062bf78bd99))
* **ci:** Consolidate and improve CI/CD pipeline ([d3d0164](https://github.com/uniespacos/uniespacos/commit/d3d0164577d02c034cbe24ad9e71c603e672b490))
* correções ([03cae98](https://github.com/uniespacos/uniespacos/commit/03cae98faad5ab837a1ead2758cb347dfefc6487))
* correções ([f57e1a2](https://github.com/uniespacos/uniespacos/commit/f57e1a2e7d3d5e79959913a57e144f8ecf0adc0d))
* correções em components, implementando logica de editar reserva ([7adab13](https://github.com/uniespacos/uniespacos/commit/7adab133bdca4ae3c7e1dc74ba4a0f6894395260))
* correções no request espaço ([3591ef5](https://github.com/uniespacos/uniespacos/commit/3591ef595aecb7a85899f1a9c00bdd8ce3bfdf58))
* corrigindo bug de notificação ([823ceeb](https://github.com/uniespacos/uniespacos/commit/823ceeb9e3e34b806c2131d7eaf3095d1bdb1ac4))
* corrigindo bugs ([f186b70](https://github.com/uniespacos/uniespacos/commit/f186b7086f24e156b7c1b178757805838350570a))
* corrigindo bugs agenda e reservas ([2571820](https://github.com/uniespacos/uniespacos/commit/257182088357a06b3b46a0ca7c8c0e99f8cbe887))
* corrigindo bugs e refatorando componentes ([a4c936d](https://github.com/uniespacos/uniespacos/commit/a4c936dbf177a9af4f8773cdd24cc44a2f2777f1))
* corrigindo bugs no fluxo de avaliar reserva ([1cc90fb](https://github.com/uniespacos/uniespacos/commit/1cc90fbd05313a8271aee2915d1851c84052faa4))
* corrigindo cadastro de modulo ([cef9471](https://github.com/uniespacos/uniespacos/commit/cef9471fb585d604785e23209920146f50a25005))
* corrigindo consultar espaços e reimportando o visualizar espaco ([6e03eed](https://github.com/uniespacos/uniespacos/commit/6e03eed122d6a55f87486c55df12577ca200c099))
* corrigindo dashboard e outras partes ([669463d](https://github.com/uniespacos/uniespacos/commit/669463d3e7b52cda10a14f0ded947815381925b9))
* corrigindo detalhes agenda ([669ec0c](https://github.com/uniespacos/uniespacos/commit/669ec0c26d1b3787c0a77ee286941a53e5cad92e))
* corrigindo espaçamento login ([faa378b](https://github.com/uniespacos/uniespacos/commit/faa378bf91acb43a5e2fc1f657cc3d6fd6fec36a))
* corrigindo espaçamento login ([0748aae](https://github.com/uniespacos/uniespacos/commit/0748aaef9599e913dd7e963b6459ed820a87963f))
* corrigindo form cadastro modulo ([509856f](https://github.com/uniespacos/uniespacos/commit/509856f691468d29837c12877a684031b6cf1a56))
* corrigindo função de excluir em cada recurso ([0c46c55](https://github.com/uniespacos/uniespacos/commit/0c46c559a42a97b15950606af8a48ae0c1169189))
* corrigindo justificativa ([b61a6d0](https://github.com/uniespacos/uniespacos/commit/b61a6d02844383d39938348438f731121af0f9d4))
* corrigindo listagem de reservas da tela ([7c03b37](https://github.com/uniespacos/uniespacos/commit/7c03b37222c9bec5ce184a4e1f3bd1218eca890f))
* corrigindo refatoração e consultas de reserva ([5937179](https://github.com/uniespacos/uniespacos/commit/59371791431e491fa62e6ad0980e195374bb73cf))
* corrigindo sidemenu ([919a459](https://github.com/uniespacos/uniespacos/commit/919a459b373463ddbadf8968bb3305abf8267c2b))
* corrigindo visualizar agenda ([c4d9b03](https://github.com/uniespacos/uniespacos/commit/c4d9b03765d96b33614a3794bd7cd4b42f0bd5f0))
* criando indices e jobs para melhor performace de manipulação dos eventos em torno de uma reserva ([9aef03c](https://github.com/uniespacos/uniespacos/commit/9aef03c08d1a0aa3ab9129df465d5af4afa284d1))
* criar componente UserController para gerenciamento de usuários com formulário de edição e listagem ([f10abf2](https://github.com/uniespacos/uniespacos/commit/f10abf2823ec6caa801d5a93a0696aa1b99f8962))
* crud modulos, e add notificação em caso de exclusão ([e32da82](https://github.com/uniespacos/uniespacos/commit/e32da82899769bb5d98fd43e3ded402a99b8915d))
* crud modulos, e add notificação em caso de exclusão ([cfd77d6](https://github.com/uniespacos/uniespacos/commit/cfd77d6fe7cb7bb87c6ecb73aea884ff23642cc4))
* crud unidade e implementando novo componente de multiselect ([770fbca](https://github.com/uniespacos/uniespacos/commit/770fbcafe36ea3552edb8eec20333b6a802c1dd6))
* **db:** add migrations for spatie permissions and migrate users ([1da06d3](https://github.com/uniespacos/uniespacos/commit/1da06d345c604e35743e129e8b9c56fef50a963f))
* **deps:** adicionar ts-node como dependência de desenvolvimento ([3998f8c](https://github.com/uniespacos/uniespacos/commit/3998f8c2e60dbbbdf5c43b12bf358b1b4222b94b))
* despachar ValidateReservationConflictsJob ao final de UpdateReservaJob ([#313](https://github.com/uniespacos/uniespacos/issues/313)) ([2202940](https://github.com/uniespacos/uniespacos/commit/2202940a60a9707a8ff7cfbcee08229c3a1660df))
* disparar evento Reverb ao término de ValidateReservationConflictsJob ([f2d7dd0](https://github.com/uniespacos/uniespacos/commit/f2d7dd05fc7ad6d1f895dbe80814f097c07552b7))
* **docs:** add project roadmap and update documentation skills ([e5c1be5](https://github.com/uniespacos/uniespacos/commit/e5c1be55fd54d55a4cb0a6e5bcb58cea732fd7a2))
* estilizar exibição de permissões e ajustar valor do status no formulário ([91301b4](https://github.com/uniespacos/uniespacos/commit/91301b4365b40c41b63ec341420498864b227676))
* estruturando horarios para receber em blocos ([4416c49](https://github.com/uniespacos/uniespacos/commit/4416c49f27b52e22a9ba92451fb7fec6fb1dd168))
* Fase 4 - Enriquecimento de canais WebSocket e atualização em tempo real de espaços ([#338](https://github.com/uniespacos/uniespacos/issues/338)) ([197b202](https://github.com/uniespacos/uniespacos/commit/197b2022c5dbdaba35b9e71ecd7df23bcf0488c9))
* finalizando atualizar espaço e iniciando crud de instituicoes ([cb8da1f](https://github.com/uniespacos/uniespacos/commit/cb8da1fbccdf101f02b08a0a8f7b48f2882e96eb))
* **frontend:** centralize permission constants and consume roles via Inertia ([0c1dfda](https://github.com/uniespacos/uniespacos/commit/0c1dfdaa57d34114b32bca3abd6d28eb40e71203))
* GAP-03 com validação de autorização + UX de contadores ([#302](https://github.com/uniespacos/uniespacos/issues/302)) ([61e3c9a](https://github.com/uniespacos/uniespacos/commit/61e3c9ab371cf56c59752b93f00eb27563e6f65d))
* general reports ([8d02e3b](https://github.com/uniespacos/uniespacos/commit/8d02e3b4eb427710cd558ca3ca258015cff3b4c6))
* impl correções em calendario ([e2b7157](https://github.com/uniespacos/uniespacos/commit/e2b71574299021eaea59720334c1e64fd762be97))
* impl crud de setores ([86988b2](https://github.com/uniespacos/uniespacos/commit/86988b2116c7497bb6443808c389b6d1fe7ba97d))
* impl editar reserva, filtro reserva, ver detalhes, excluir expaco, correção botão cancelar ([a9a32eb](https://github.com/uniespacos/uniespacos/commit/a9a32ebe444ab089484554a0d7bdd4fa6c92c78b))
* impl filtro de busca de permissoes ([2986fbc](https://github.com/uniespacos/uniespacos/commit/2986fbcdd2c9d94541018ddb88dbb1a294e7dc8c))
* impl gestão de usuario  e atribuilçai de cargo de gestor ([c4c2a9d](https://github.com/uniespacos/uniespacos/commit/c4c2a9da709500b23e6ecc43fdaadf1a4a3940b1))
* impl gestao geral ([5a9b2fa](https://github.com/uniespacos/uniespacos/commit/5a9b2fa38a7058bcb879e097ba46687690bd627e))
* impl logica da notificação ([1a249c2](https://github.com/uniespacos/uniespacos/commit/1a249c22525130a3f5cb07ca14701826f99668c1))
* impl melhorias na interface e na visão de detalhes da reserva ([edece1e](https://github.com/uniespacos/uniespacos/commit/edece1ecc25be942cf67926b4db514322a11f09a))
* impl nova logica de avaliação e visualização reserva ([0769b86](https://github.com/uniespacos/uniespacos/commit/0769b867bd9cf042580a698ccb292877df3a49e2))
* impl nova logica de reserva com granularidade ([b32d4b7](https://github.com/uniespacos/uniespacos/commit/b32d4b78e3c49490a2ec41969b40e68966f36ea3))
* impl novo dashboard ([0e33f4b](https://github.com/uniespacos/uniespacos/commit/0e33f4b5b828cb048bd88c25a9c9e1a16c56889c))
* impl novos dashboards e corrigindo avaliação ([fe6aae5](https://github.com/uniespacos/uniespacos/commit/fe6aae5601d27a6070fbcd371347a931effc63ce))
* impl situacao inativa, polices, recorrencia ao model, correções nas pages ver reservas e ver agenda atualização de tipos no react ([bca23a6](https://github.com/uniespacos/uniespacos/commit/bca23a67377a801a1979afdaaf2fecf42b3a31d1))
* impl tela de gerir reservas, fragmentando telas para melhor organização, corrigindo controllers ([442b8af](https://github.com/uniespacos/uniespacos/commit/442b8af7c1d64296a30e2779dc792c4ff368e480))
* impl validação de conflitos ao avaliar reserva ([12f8de4](https://github.com/uniespacos/uniespacos/commit/12f8de455c63cd820e94f65b162404261ebd216f))
* implementando logica de edição de reserva ([43b5a71](https://github.com/uniespacos/uniespacos/commit/43b5a7119daea9591a9017297ea475d19c44b72c))
* implementar auto-reload em AvaliarReservaPage ao término de validação de conflitos ([11f5999](https://github.com/uniespacos/uniespacos/commit/11f59996d408993a625dbd94dedca799145ecc7a))
* implementar CRUD completo para usuários com validações e gerenciamento de status e funções ([b7b3c4b](https://github.com/uniespacos/uniespacos/commit/b7b3c4b681bb72301a8e60ebb251b7966aa98eff))
* implementar pipeline CI/CD completo com linting, testes e deploy ([d1d4618](https://github.com/uniespacos/uniespacos/commit/d1d4618bc7508561f06c8bf0a8cd30a0069c7bea))
* implementar pipeline CI/CD completo com verificação de qualidade, testes e deploy em produção ([9ff7546](https://github.com/uniespacos/uniespacos/commit/9ff754693758b9285769c9818f3e6bf56e179d61))
* Introduce PHP Laravel skill with extensive capabilities ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Introduce PHP Laravel skill with extensive capabilities ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* melhorando estrutura e resolvendo bugs de implementação ([ac8185b](https://github.com/uniespacos/uniespacos/commit/ac8185b9d44957d675d860a867f115fe0e25c33a))
* melhorando gerenciamento de espacos ([d36ee4f](https://github.com/uniespacos/uniespacos/commit/d36ee4fe73921b40fb85de76bfd8f4f4db5418de))
* melhorando visualizar modulos e formulario de cadastro e edição ([f1cc402](https://github.com/uniespacos/uniespacos/commit/f1cc4023a24c73b7ffadbdc18b9b3cd81ffed7f8))
* **nginx:** atualizar configuração do Nginx para redirecionamento HTTP e melhorar segurança ([fd53533](https://github.com/uniespacos/uniespacos/commit/fd535330c71c82cabcac187dfed5d3a730ddecb7))
* **nginx:** atualizar configuração do Nginx para suporte a SSL e redirecionamento HTTP para HTTPS ([502657b](https://github.com/uniespacos/uniespacos/commit/502657bb91a6affd351da99ed214d584e7ec6e36))
* organizar rotas com comentários e seções para melhor legibilidade ([42d57e2](https://github.com/uniespacos/uniespacos/commit/42d57e205c3dce34eec007b1cdf52ebe2b2f715d))
* **permissions:** add reports permissions to catalog ([7501d82](https://github.com/uniespacos/uniespacos/commit/7501d82383bfab1b327f5728a95218be2b2a1c88))
* **permissions:** expand catalog with roles management permissions ([de5c4cd](https://github.com/uniespacos/uniespacos/commit/de5c4cd4c22642b789f777cee8f963770d850d8a))
* **refactor:** Phase 1 - Domain Removal & Presentation Setup ([8d48f8e](https://github.com/uniespacos/uniespacos/commit/8d48f8e49d2e7f1e25f5fe8b2676788ac968226f))
* **refactor:** Phase 1 - Foundation & Shared Abstractions ([132665e](https://github.com/uniespacos/uniespacos/commit/132665e303a982a81abe7f9b4d43d792434834fc))
* **refactor:** Phase 2 - Atomic UI Migration & Component Re-mapping ([a783a47](https://github.com/uniespacos/uniespacos/commit/a783a473aae75040238990b7a7c6cea84407ac0f))
* **refactor:** Phase 2 - Pilot Feature Reservas (Minhas Reservas) ([b5f46b3](https://github.com/uniespacos/uniespacos/commit/b5f46b3d1caba72a3fa8f4a2de35e25f1b4b7f95))
* **refactor:** Phase 3 - Reservas Gestor & Evaluation Screens ([97b290a](https://github.com/uniespacos/uniespacos/commit/97b290a0cd8d482156592ebbbe2ade4f462f242a))
* **refactor:** Phase 4 - Espacos & Favoritos Features ([4106135](https://github.com/uniespacos/uniespacos/commit/4106135f09f9d04efbf54d4fa0c42ecc20ce2b41))
* **refactor:** Phase 5 - Administrativo & Settings Refactoring ([5b25b05](https://github.com/uniespacos/uniespacos/commit/5b25b05077c29cf9e31a175b53913aa4d825c1b8))
* **refactor:** Phase 6 - Backend REST API Transition & Swap ([8bd4d93](https://github.com/uniespacos/uniespacos/commit/8bd4d932a0eced27e2017acca0fa9d801b9be401))
* refatorar UserController para incluir novos componentes de UI e melhorar a gestão de usuários ([a48200d](https://github.com/uniespacos/uniespacos/commit/a48200dc0454926b087e68f0b76fbf36598d12ae))
* registry singleton de canais Echo com migração de consumidores (GAP-11, Fase 3) ([8c4bb98](https://github.com/uniespacos/uniespacos/commit/8c4bb9867150626d0715163c5fda09a3262e6ab1))
* **relatorios:** add dashboard UI with charts and usable filters ([8d79c72](https://github.com/uniespacos/uniespacos/commit/8d79c722d2f1e368bf539af98cc1c12b247d9e8d))
* **relatorios:** add general reports module ([b566b19](https://github.com/uniespacos/uniespacos/commit/b566b1995bf59487003b17c9bc860d9ef8245ca6))
* **relatorios:** serve report data for on-screen exploration ([cdf70f6](https://github.com/uniespacos/uniespacos/commit/cdf70f62edb19a9dac3c57cfd1975e836168abfd))
* remover componente VisualizarEspaço e suas dependências ([9e22f5c](https://github.com/uniespacos/uniespacos/commit/9e22f5cf8c0919a05f0e47ac6509a9fe85a15820))
* remover itens de menu comentados e organizar importações no AppSidebar ([09d0afa](https://github.com/uniespacos/uniespacos/commit/09d0afac7c295b7ca9181c41857a844dc466cf0b))
* remover itens de menu comentados no AppSidebar ([dac5262](https://github.com/uniespacos/uniespacos/commit/dac526274b54891d296ff30faefbf389efab4077))
* **reservas:** add command to clean duplicated horarios ([773df46](https://github.com/uniespacos/uniespacos/commit/773df465b059c370589f8225a66a858f72ca2f1c))
* **reservas:** add horario expansion service ([2556e23](https://github.com/uniespacos/uniespacos/commit/2556e23a4236fff74ba660dc744a762ce4d85d2a))
* **reservas:** forbid duplicated horarios at the database level ([aed5d72](https://github.com/uniespacos/uniespacos/commit/aed5d72617d8062260f4e64d52c118366cdd288c))
* **reservas:** forbid duplicated horarios at the database level ([c61b108](https://github.com/uniespacos/uniespacos/commit/c61b108b562822e12549880ca2e0a9f96993aa0a))
* **roles-ui:** add roles management page and direct permissions tab ([439f4ee](https://github.com/uniespacos/uniespacos/commit/439f4ee87462c365dbcce8db92e6c2f9a0219d47))
* **roles:** add backend layers for granular role and permission CRUD ([14a412d](https://github.com/uniespacos/uniespacos/commit/14a412da0e41762f59a16a6014bd7137d75b5856))
* **sidebar:** add unit tests for sidebar and fix cookie handling in tests ([5709191](https://github.com/uniespacos/uniespacos/commit/570919116a30fe42b01a893f2a6a77a9e5b6c902))
* **ssl:** adicionar suporte a variáveis de ambiente para caminhos de certificados SSL ([fc4e934](https://github.com/uniespacos/uniespacos/commit/fc4e9343aaef30b3b710a7c2c4455d858286b300))
* tornar fluxo do usuário comum mais direto até a reserva ([#276](https://github.com/uniespacos/uniespacos/issues/276)) ([7da06da](https://github.com/uniespacos/uniespacos/commit/7da06da6e46f981d7f6d5f795ed4e8d475345444))


### Bug Fixes

* **#255:** recalcular data_inicial/data_final no escopo single ([fa758ae](https://github.com/uniespacos/uniespacos/commit/fa758ae39539fb4c112786da33e42cca877f78d9))
* adiciona declare(strict_types=1) na migration de revogação de permissão ([#347](https://github.com/uniespacos/uniespacos/issues/347)) ([f234e23](https://github.com/uniespacos/uniespacos/commit/f234e2360c343a0449baa1f951b20494d7290127))
* adicionar suporte a pull requests nos workflows de CI/CD ([2bec595](https://github.com/uniespacos/uniespacos/commit/2bec5957ef45e813c674cceb714d087bd0c97657))
* admin não gerencia mais reservas de terceiros (cancelamento) ([#344](https://github.com/uniespacos/uniespacos/issues/344)) ([a6c69df](https://github.com/uniespacos/uniespacos/commit/a6c69df0fb80d8a40fa306339562cd199dc66de4))
* ajustando identidade visual e correções de performace ([#268](https://github.com/uniespacos/uniespacos/issues/268)) ([1b11e12](https://github.com/uniespacos/uniespacos/commit/1b11e12b89dfac2ff2f2eae635618371fd7b19d3))
* ajustar caminhos de certificados e habilitar tags semver ([#219](https://github.com/uniespacos/uniespacos/issues/219)) ([1764be5](https://github.com/uniespacos/uniespacos/commit/1764be5087d885ba2f3ac0e74f8c12c6f8badc08))
* ajustar comandos do Docker Compose para não reconstruir imagens desnecessariamente ([2e57474](https://github.com/uniespacos/uniespacos/commit/2e57474d2de0ef6099ffcac7bc53660c118f5e4a))
* ajustar formatação e espaçamento em workflows do GitHub ([5f34f9f](https://github.com/uniespacos/uniespacos/commit/5f34f9f468d01ec1e69f10f8b1468c9a5a5a98a6))
* ajustar validação e formatação do telefone no registro de usuário ([#116](https://github.com/uniespacos/uniespacos/issues/116)) ([f2c1f42](https://github.com/uniespacos/uniespacos/commit/f2c1f42b18858c8f64452f25124fc905e1dfc3a6))
* ajustar variáveis de ambiente no stack.env para correspondência com .env ([31e67ee](https://github.com/uniespacos/uniespacos/commit/31e67eef0b433e0bd80407bc64e3c53d52965686))
* alterando rotas botão ([f56f055](https://github.com/uniespacos/uniespacos/commit/f56f05587420cf9611cbdd2dab52759c847e76d8))
* alterando storage link para dentro do dockerfile php-fpm ([7586f11](https://github.com/uniespacos/uniespacos/commit/7586f118ca42af27c35f341b67681331e9a9bbf8))
* atualizar a versão do PHP para 8.4 e otimizar a cópia de arquivos no Dockerfile ([2558ff6](https://github.com/uniespacos/uniespacos/commit/2558ff6eb8496fdb232c867d64da2a65247dfb37))
* atualizar arquivos de ambiente para stack.env em serviços no Docker Compose ([5e5971a](https://github.com/uniespacos/uniespacos/commit/5e5971aac874c95921dca609089af9457dd7e99c))
* atualizar configuração de envio de e-mails para SMTP ([3a7dee2](https://github.com/uniespacos/uniespacos/commit/3a7dee2cbf43176e09c3dc05cd702d77ded6dc81))
* atualizar textos e rotas para a funcionalidade de redefinição de… ([#161](https://github.com/uniespacos/uniespacos/issues/161)) ([704eb6a](https://github.com/uniespacos/uniespacos/commit/704eb6a25e2986c245de52dae1baa9bf9fea899e))
* browser tab title not updating correctly ([#110](https://github.com/uniespacos/uniespacos/issues/110)) ([#115](https://github.com/uniespacos/uniespacos/issues/115)) ([7fddcca](https://github.com/uniespacos/uniespacos/commit/7fddcca880bc302aef8483eaa56f7c585c687acc))
* **ci:** adicionar condição para execução do job de build e push apenas em eventos de push ([f54c889](https://github.com/uniespacos/uniespacos/commit/f54c889278c6ce5057e5e4b15f7d4bc5dde784dd))
* **ci:** Adicionar etapa para corrigir permissões e ajustar variáveis de ambiente no docker-compose ([f3a0f2e](https://github.com/uniespacos/uniespacos/commit/f3a0f2e05675d8e7728b3b185f20c9e5cead038f))
* **ci:** adicionar instalação e configuração do cloudflared para proxy SSH no deploy ([3aa5e6b](https://github.com/uniespacos/uniespacos/commit/3aa5e6b54d25f02da24f02b5b0d9883f3d87ee50))
* **ci:** ajustar configuração do SSH para usar variáveis de ambiente com cloudflared ([504ce27](https://github.com/uniespacos/uniespacos/commit/504ce277d9e0e99b2dd9783a6a1c321d8de8831d))
* **ci:** Ajustar permissões de usuário para instalação de dependências PHP no workflow ([dd174bf](https://github.com/uniespacos/uniespacos/commit/dd174bfda7f3e6050df8043cd821735354a76e68))
* **ci:** atualizar chave APP_KEY e ajustar estrutura do diretório de build no workflow CI/CD ([53ed3d5](https://github.com/uniespacos/uniespacos/commit/53ed3d571b22440ad578ace147311548ece2ab8b))
* **ci:** Atualizar comando de correção de permissões para incluir diretório vendor ([eb73265](https://github.com/uniespacos/uniespacos/commit/eb7326564c9f6b9eda06140bd6e868408b91927a))
* **ci:** corrigir comando de execução de testes para usar bash e configurar NVM ([a447d98](https://github.com/uniespacos/uniespacos/commit/a447d98bffd268b536ecd665c1f1c4ed4e56b6a1))
* **ci:** create and migrate the dedicated test database ([cd4a467](https://github.com/uniespacos/uniespacos/commit/cd4a467ea40f8222ffa4d63f866e84eebad002ab))
* **ci:** criar e definir permissões para diretórios graváveis no workflow de testes ([f459272](https://github.com/uniespacos/uniespacos/commit/f459272042d254ef76710caa3bfe68898053c167))
* **ci:** Ensure workspace is ready before composer install and correct ci.yml structure ([d93e20f](https://github.com/uniespacos/uniespacos/commit/d93e20f5e27417241e69697956978ed71ddba9dc))
* **ci:** expor UID e GID no workflow de testes para garantir permissões corretas ([859324a](https://github.com/uniespacos/uniespacos/commit/859324a3f72601d523fbe723d7e1ce4870954c26))
* **ci:** Improve workspace readiness check with timeout and health status verification ([0bc1223](https://github.com/uniespacos/uniespacos/commit/0bc12234ea2f5daed6e14b4e3fa844ee04f4e5db))
* **ci:** mover variáveis de ambiente para a seção correta no job de deploy para staging ([c170ff8](https://github.com/uniespacos/uniespacos/commit/c170ff83e5fb296711c88a11878a1c8e0bd9eaaa))
* **ci:** refatorar etapas de configuração e teste no workflow CI/CD para melhorar a legibilidade e a manutenção ([9a5cf91](https://github.com/uniespacos/uniespacos/commit/9a5cf917b670023b28ff17cf67aaeeb2a7f98229))
* **ci:** remover espaços em branco desnecessários e ajustar formatação no workflow CI/CD ([59baffc](https://github.com/uniespacos/uniespacos/commit/59baffc7ad44df98212ab4311bbc650d7241b95b))
* **ci:** remover etapas de formatação e depuração do container, mantendo a correção de permissões ([69117ac](https://github.com/uniespacos/uniespacos/commit/69117ac337fc2138c5662314a3d34753bbd8396a))
* **ci:** Reorganizar etapa de correção de permissões para garantir execução correta no workflow ([921c379](https://github.com/uniespacos/uniespacos/commit/921c37929b3939b451cd1e78024bf24e61b8ac6d))
* **ci:** Restructure CI/CD for production with Caddy configuration and deploy scripts ([#215](https://github.com/uniespacos/uniespacos/issues/215)) ([d1e44c7](https://github.com/uniespacos/uniespacos/commit/d1e44c71dc1c74b6eb48d3eb0e1b1a63e9775f83))
* **ci:** Restructure CI/CD for production with Caddy configuration and scripts ([#217](https://github.com/uniespacos/uniespacos/issues/217)) ([d07a85e](https://github.com/uniespacos/uniespacos/commit/d07a85e6fa12cccb4008210a11cfff12c6a780ed))
* **ci:** Separate build and startup steps for services and add debug logs ([8ee21c7](https://github.com/uniespacos/uniespacos/commit/8ee21c7b420b1b2647adba72fa05b96625500957))
* **ci:** Set permissions for workspace directory in CI workflow ([e3ad8fd](https://github.com/uniespacos/uniespacos/commit/e3ad8fddd4a3ef8356ab187b8447bc7a8fba918a))
* **ci:** Set write permissions for Laravel directories in CI workflow ([5d3e34f](https://github.com/uniespacos/uniespacos/commit/5d3e34fcb5df7f8581027f76228e25aa17f37983))
* **ci:** skip TelescopeServiceProvider when telescope package is absent ([accf075](https://github.com/uniespacos/uniespacos/commit/accf075c5bf5a1de2a03bfa8a45f17c878536aa4))
* **ci:** skip TelescopeServiceProvider when telescope package is absent ([af903ab](https://github.com/uniespacos/uniespacos/commit/af903ab00d29ac45e5f1a03d5cc5e0bcc2eba109))
* **ci:** trigger staging pipeline only on staging tags ([cbc4e0c](https://github.com/uniespacos/uniespacos/commit/cbc4e0c8086c8480d1bfd23a8c001e06008fb4a8))
* **ci:** use cloudflared-recognized env vars for Access service token auth ([c4288b9](https://github.com/uniespacos/uniespacos/commit/c4288b90cc4a354cd641a073ed1abaeeb52202bf))
* **ci:** use cloudflared-recognized env vars for Access service token auth ([7c20b8e](https://github.com/uniespacos/uniespacos/commit/7c20b8ea9bd23c5ec17129f30f5c1a3e2ea5720b))
* **ci:** use prerelease versioning strategy for staging releases ([70224b7](https://github.com/uniespacos/uniespacos/commit/70224b76ff8a1c68b56aa839946b0d761675da46))
* **container:** bind all repository interfaces in AppServiceProvider ([042096a](https://github.com/uniespacos/uniespacos/commit/042096a9c1dab32d8a892a3733dbfa51b8df017c))
* **container:** bind all repository interfaces in AppServiceProvider ([cb88e04](https://github.com/uniespacos/uniespacos/commit/cb88e04fadfcb351f2f5d858ee754d4040a963ab))
* correção bug avaliarreserva recorrente ([6a20687](https://github.com/uniespacos/uniespacos/commit/6a206876e8cd68f16d3a42b04392d12009b364ff))
* correção de logo do uniespacos ([08ddf43](https://github.com/uniespacos/uniespacos/commit/08ddf43e68cdb5caf28c426a3101736b82d58f6c))
* correção no slot header com o horario ([b3fc0ad](https://github.com/uniespacos/uniespacos/commit/b3fc0ad4d3f6f30025009c141a47bfc613dfe0f8))
* correção nome de modulo EspacoCard ([bd5f589](https://github.com/uniespacos/uniespacos/commit/bd5f589383a25181cf5a7224ccdcae07fdfb9bbc))
* correção slotcell ([8285851](https://github.com/uniespacos/uniespacos/commit/82858513b1bb3cf5d7f4aa91f3df79a540b254ce))
* corrige estilo de código no UpdateReservaJob (Pint) ([fe74b12](https://github.com/uniespacos/uniespacos/commit/fe74b121137166fcda6a41cede75b4eff2d3f8bd))
* corrigindo bug card espaços ([edeac05](https://github.com/uniespacos/uniespacos/commit/edeac05d8956e36a0bbba8df1ccd7fa61dd4e4fa))
* corrigindo bug de texto validation ([f2b0a21](https://github.com/uniespacos/uniespacos/commit/f2b0a21b66f1d78c9ba05287b2d06e8a6ecba13d))
* corrigindo bugs de interface e notificações ([eb4e2b7](https://github.com/uniespacos/uniespacos/commit/eb4e2b7dc6d8f8c32934d4f21eee0dc9462b2dc5))
* corrigindo erro ao atualizar espaço ([7208b5f](https://github.com/uniespacos/uniespacos/commit/7208b5f6d5d015f9449a24280cf334f97141e37d))
* corrigindo forma de listar agendas com base se tem usuario gestor ([5ba858e](https://github.com/uniespacos/uniespacos/commit/5ba858ef50a4a211bed6afea0a5312a1cc03fce4))
* corrigindo forma de listar agendas com base se tem usuario gestor ([29eea8d](https://github.com/uniespacos/uniespacos/commit/29eea8d7b279f5421017da3e7ac86b5843afc97a))
* corrigindo itens da lista ([e6a6c73](https://github.com/uniespacos/uniespacos/commit/e6a6c732dd9d2c093d5d516db57c1509252cb5c7))
* corrigindo logica de filtro de busca de espaços ([0749f8f](https://github.com/uniespacos/uniespacos/commit/0749f8f836b35ce74a60be97faa29f77ce22a159))
* corrigindo ordem de gestores turno ([#258](https://github.com/uniespacos/uniespacos/issues/258)) ([4374bcd](https://github.com/uniespacos/uniespacos/commit/4374bcdafb88fd4802d83dc53d09cd3df8a1b2d7))
* corrigindo ordem de listar agendas ([c6cf433](https://github.com/uniespacos/uniespacos/commit/c6cf433594d4944475a52a379839dc53d2616fb1))
* corrigindo ordem de listar agendas ([3dc0375](https://github.com/uniespacos/uniespacos/commit/3dc037520158ab46ae610cdf8a3c32f3bfaba388))
* corrigindo redirecionamento de rota show reserva ([510d94c](https://github.com/uniespacos/uniespacos/commit/510d94c357d2a3d2719656daf588d277f7e5834d))
* corrigindo tipo de descrição em tabela espaços ([faeaf7e](https://github.com/uniespacos/uniespacos/commit/faeaf7e315072b10de7d1fc658f0df720c91e2fe))
* corrigir a formatação do bloco de código no README.md ([fb45fdf](https://github.com/uniespacos/uniespacos/commit/fb45fdfa67adcdce6842c3d3e20798e36b19e338))
* corrigir branches em workflows para usar 'development' ao invés de 'develop' e remover push desnecessário no deploy ([c004b76](https://github.com/uniespacos/uniespacos/commit/c004b76a5f149ed25b93493a226706e35fbf4e3d))
* corrigir caminhos do Dockerfile para caminhos relativos no compose.prod.yml ([8bbc815](https://github.com/uniespacos/uniespacos/commit/8bbc8157f224244144709db7fd96b0a99493e03e))
* corrigir configuração do workflow de validação de produção e ajustar variáveis de ambiente ([2a1d55d](https://github.com/uniespacos/uniespacos/commit/2a1d55d763153910f8161f94c30824f3d932d97c))
* corrigir cópia do arquivo .env para o ambiente de CI ([260a98e](https://github.com/uniespacos/uniespacos/commit/260a98e7386f7d7824dee52a22ef63b46795dec8))
* corrigir criação do arquivo .env para o ambiente de CI e ajustar variáveis críticas ([9b34863](https://github.com/uniespacos/uniespacos/commit/9b34863483f13058fa74dbf6b536ef8a0fc317ef))
* corrigir erros ESLint no teste e componentes React ([#309](https://github.com/uniespacos/uniespacos/issues/309)) ([e6b64ff](https://github.com/uniespacos/uniespacos/commit/e6b64ff751e4b767e033fa1a7dba2316127fb87c))
* corrigir eslint-suppressions.json órfão que quebrava o CI/CD Staging ([#291](https://github.com/uniespacos/uniespacos/issues/291)) ([f6293db](https://github.com/uniespacos/uniespacos/commit/f6293db67dc7d689dd0a0e7e24f550637f9d8254))
* corrigir nome do container de app no health check do script de deploy ([a909c22](https://github.com/uniespacos/uniespacos/commit/a909c2268187d25ec6d6eae7b6f2adc29e9cc2f8))
* corrigir variáveis de autenticação no template de implantação do Portainer ([2cacbb5](https://github.com/uniespacos/uniespacos/commit/2cacbb531476eb78840624872a43128a2d2d484d))
* **docker:** correct default GHCR image path in compose.prod.yml ([ff32751](https://github.com/uniespacos/uniespacos/commit/ff32751b4b4e069293548fa9433292b6703f1bec))
* **docker:** correct default GHCR image path in compose.prod.yml ([7bef57d](https://github.com/uniespacos/uniespacos/commit/7bef57d51d14577a6966eb13cc6562ea8a005b7c))
* **docker:** give staging its own cert-free Caddy config ([3e8b169](https://github.com/uniespacos/uniespacos/commit/3e8b169648893190c3ee9641a336713796dd97a7))
* **docker:** give staging its own cert-free Caddy config ([8369e63](https://github.com/uniespacos/uniespacos/commit/8369e634c7c69719d0b90bb8f65cf18923d907c7))
* **docker:** publish staging web port to match Cloudflare Tunnel target ([4431289](https://github.com/uniespacos/uniespacos/commit/443128983e1da43c0ab772952948d3cb879d5156))
* **docker:** publish staging web port to match Cloudflare Tunnel target ([b7219c6](https://github.com/uniespacos/uniespacos/commit/b7219c64fa9f4872cbd66110d027ed57bd2e42b3))
* **echo:** parametrizar tipos e eliminar suppressões de eslint ([#341](https://github.com/uniespacos/uniespacos/issues/341)) ([4ac7692](https://github.com/uniespacos/uniespacos/commit/4ac7692216b984c1e8ab8047169ba40e405bc6ce))
* ensure staging deployment uses development image tag ([#65](https://github.com/uniespacos/uniespacos/issues/65)) ([71827f5](https://github.com/uniespacos/uniespacos/commit/71827f540a3194c013d82c48a6210452f813dc74))
* erro listar reservas ([20376f0](https://github.com/uniespacos/uniespacos/commit/20376f034143ecbb9bb91111f306f089f0fe70a3))
* espacos favoritos, redirecionando para agenda de espaco ([c444d5a](https://github.com/uniespacos/uniespacos/commit/c444d5a9ee3830d9b44b6cd070c055a6b2964b15))
* espacos que gerencio ([860fb24](https://github.com/uniespacos/uniespacos/commit/860fb240a4363362b5474e1a3dbfe3c13cf5963c))
* exibir modulo e andar na listagem de reservas ([#261](https://github.com/uniespacos/uniespacos/issues/261)) ([4cd67ea](https://github.com/uniespacos/uniespacos/commit/4cd67ea613dc4f11053dad8d85f62c78bfff4c7b)), closes [#105](https://github.com/uniespacos/uniespacos/issues/105)
* expansao dupla recorrencia ([13c42f3](https://github.com/uniespacos/uniespacos/commit/13c42f31c145e828e0a911abb214f45dfdbb3804))
* gerar e-mail com entropia real em UserFactory para evitar colisão entre testes ([#328](https://github.com/uniespacos/uniespacos/issues/328)) ([cca81aa](https://github.com/uniespacos/uniespacos/commit/cca81aa5981bfa86073d56f816a9a8be3dfef711))
* impedir ressurreição de reserva arquivada em avaliação ([#265](https://github.com/uniespacos/uniespacos/issues/265)) ([#299](https://github.com/uniespacos/uniespacos/issues/299)) ([5161d2b](https://github.com/uniespacos/uniespacos/commit/5161d2bcc3eac1d7a5a94c2452967d184dba8b64))
* Import useCallback hook ([#114](https://github.com/uniespacos/uniespacos/issues/114)) ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* improve type safety in calendar-slot-cell with explicit boolean comparisons ([#353](https://github.com/uniespacos/uniespacos/issues/353)) ([c9ddf2a](https://github.com/uniespacos/uniespacos/commit/c9ddf2a01802154987e86f9bdcd7fc8ff80fa572))
* improve type safety in calendar-slot-cell with explicit boolean comparisons ([#355](https://github.com/uniespacos/uniespacos/issues/355)) ([27a5cbc](https://github.com/uniespacos/uniespacos/commit/27a5cbcbaa877033f5d2ad07a6f6e7261c061382))
* issue semana reserva notificacao ([#256](https://github.com/uniespacos/uniespacos/issues/256)) ([3b62a3e](https://github.com/uniespacos/uniespacos/commit/3b62a3e54de4bca11623dc54b0cd0c5db1b9adab))
* melhora contraste e clareza dos slots de horário no calendário ([#349](https://github.com/uniespacos/uniespacos/issues/349)) ([0053c48](https://github.com/uniespacos/uniespacos/commit/0053c48a2e1b454138081034410f05e49f4b1812))
* modal branco ao criar reserva e calendário sem atualização em tempo real ([#307](https://github.com/uniespacos/uniespacos/issues/307)) ([9058b73](https://github.com/uniespacos/uniespacos/commit/9058b737cde9a47beb0b9508d9df1795fe3cf4f4))
* otimizar a geração de arquivos .env e stack.env no workflow de validação de produção ([da2aa3e](https://github.com/uniespacos/uniespacos/commit/da2aa3ea1059ef5da56dfcd6e4d340eec538d5f1))
* otimizar Gerenciar Usuarios, corrigir N+1 de favoritos e mapear nome do andar ([#270](https://github.com/uniespacos/uniespacos/issues/270)) ([238cf75](https://github.com/uniespacos/uniespacos/commit/238cf75ccdf9741d45e317f4526e0db67e018b0f))
* padronizar arquitetura frontend e unificar filtro de espacos ([#273](https://github.com/uniespacos/uniespacos/issues/273)) ([aecbb0e](https://github.com/uniespacos/uniespacos/commit/aecbb0ecf0e30c0ab5c5023bff69d226226d982b))
* padronizar envelope de erro JSON e logging da aplicacao ([#263](https://github.com/uniespacos/uniespacos/issues/263)) ([a504887](https://github.com/uniespacos/uniespacos/commit/a504887ac0c60fa6aaffbe31a6aaba1eee49fba0))
* recolher filtros avançados da busca de espaços no mobile ([#280](https://github.com/uniespacos/uniespacos/issues/280)) ([3e2649a](https://github.com/uniespacos/uniespacos/commit/3e2649a2faaa864bfd08560ca88c24206e86bb17))
* **relatorios:** base occupancy rate on distinct slots ([4a11285](https://github.com/uniespacos/uniespacos/commit/4a11285803b88c2e4e58bd21174218c93648983b))
* remove console.log ([ad7f504](https://github.com/uniespacos/uniespacos/commit/ad7f504731c9b15402c7f751b6826860c337b7a0))
* remove gap 01 obsolete ([#318](https://github.com/uniespacos/uniespacos/issues/318)) ([b7404ab](https://github.com/uniespacos/uniespacos/commit/b7404abe9b17635902b0fe533b218475f8dfcd67))
* removendo console.log de produção ([633bc1d](https://github.com/uniespacos/uniespacos/commit/633bc1d8d797d94785a277a7a0793a5543756dde))
* removendo console.log de produção ([ac71105](https://github.com/uniespacos/uniespacos/commit/ac71105039085f5f4f389f5c82a2af8f857ddb12))
* removendo reservas inativas do dashboard ([03ed7e7](https://github.com/uniespacos/uniespacos/commit/03ed7e768c2cdd74f514598e0d311c35cbd25df6))
* removendo reservas inativas do minhas reservas ([e8fe93e](https://github.com/uniespacos/uniespacos/commit/e8fe93efbcf19a074ac0b2bd7828abf0408c2b5a))
* remover a propriedade "peer" de várias dependências no package-lock.json ([6ff4527](https://github.com/uniespacos/uniespacos/commit/6ff452739c8f831d05600421b7a55216e7863aaa))
* remover cards de status de reservas do dashboard do usuário comum ([#278](https://github.com/uniespacos/uniespacos/issues/278)) ([678eb12](https://github.com/uniespacos/uniespacos/commit/678eb123ed2b6bf957642b5f1c858c35e5cea453))
* remover hook obsoleto useReservationValidation de AvaliarReservaPage ([#316](https://github.com/uniespacos/uniespacos/issues/316)) ([f1609fa](https://github.com/uniespacos/uniespacos/commit/f1609fa6793d374cffc04c05fa33a74076b252ad))
* remover tipo não utilizado "@types/testing-library__jest-dom" do tsconfig.json ([4818d26](https://github.com/uniespacos/uniespacos/commit/4818d26e17013ea89775443650b24260bfa1f142))
* remover variáveis de porta do serviço web no compose.prod.yml ([8cb4988](https://github.com/uniespacos/uniespacos/commit/8cb4988c1161443bb43d30823581cea154536752))
* removing dump and die ([d83a674](https://github.com/uniespacos/uniespacos/commit/d83a674b34007c7a9c51b45553d8f4ad9f3d1c3e))
* removing dump and die ([434208d](https://github.com/uniespacos/uniespacos/commit/434208d1b3aa71eb9c2ae73d62072b42ac573140))
* **reservas:** stop duplicating horarios when creating a reservation ([38466e3](https://github.com/uniespacos/uniespacos/commit/38466e3a988cf201407b3ddfcc4efb3f6c0a0f37))
* **reservas:** stop duplicating horarios when editing a reservation ([6647770](https://github.com/uniespacos/uniespacos/commit/6647770f795ac9c8c8ca3710e07ea3ec5ea38c38))
* **reservations:** Resolve date selection and recurrence bugs ([#113](https://github.com/uniespacos/uniespacos/issues/113)) ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Resolve test suite errors ([bcfb586](https://github.com/uniespacos/uniespacos/commit/bcfb58635c2afe45367c9c069439da629b973137))
* separar arquivamento da situacao no filtro de reservas ([#266](https://github.com/uniespacos/uniespacos/issues/266)) ([8f180f0](https://github.com/uniespacos/uniespacos/commit/8f180f07237ada5910bede80a60dbe5497c3300f)), closes [#108](https://github.com/uniespacos/uniespacos/issues/108)
* set default locale to pt-BR for Calendar component ([#97](https://github.com/uniespacos/uniespacos/issues/97)) ([73f5db5](https://github.com/uniespacos/uniespacos/commit/73f5db523c854dd39d06f212dc0230c4685b00fa))
* Setup PostgreSQL service for CI tests and add missing ReservaMiddleware ([c903196](https://github.com/uniespacos/uniespacos/commit/c9031968c8e9598f99c2e2e68cd55c14bbfe2dc1))
* **sidebar:** persist state using cookies ([2b80efe](https://github.com/uniespacos/uniespacos/commit/2b80efe5c1c60f053a976ef73dc17b2618054734))
* solving idor reserva authorization ([#253](https://github.com/uniespacos/uniespacos/issues/253)) ([4a59670](https://github.com/uniespacos/uniespacos/commit/4a59670a21d2b847f6ebce9d0d15586b08d8b676))
* **style:** use imported Telescope provider class per Pint fully_qualified_strict_types ([c1a298c](https://github.com/uniespacos/uniespacos/commit/c1a298c13cbb4014e1be930a97fb158a20c9226c))
* **style:** use imported Telescope provider class per Pint fully_qualified_strict_types ([ece021e](https://github.com/uniespacos/uniespacos/commit/ece021e440fc87090076b2d3efa74dc9884695e7))
* substituir a construção de imagens Docker por imagens pré-construídas no compose.prod.yml ([3a71b45](https://github.com/uniespacos/uniespacos/commit/3a71b45f3d79af667f92a4b0db4f61eb4ad666f4))
* **tests:** adicionar verificação para método withoutVite no TestCase e corrigir formatação no ExampleTest ([12c114e](https://github.com/uniespacos/uniespacos/commit/12c114e1e018fd8b33ea16b293fe4668aaf57b5d))
* **tests:** force queue and cache drivers in phpunit config ([231b865](https://github.com/uniespacos/uniespacos/commit/231b8657a83c2ee830b97d87cd568cd130b63895))
* **tests:** remover espaço em branco desnecessário no método setUp e adicionar nova linha no final do arquivo ExampleTest ([9fd628d](https://github.com/uniespacos/uniespacos/commit/9fd628d8b995ecd9eba56c51f3eb7383670aee1d))
* **tests:** run the suite against a dedicated database ([f9a86d0](https://github.com/uniespacos/uniespacos/commit/f9a86d014013e482d4dd299f30a241cc875db081))
* tratar reserva arquivada como estado terminal na avaliação ([#284](https://github.com/uniespacos/uniespacos/issues/284)) ([3efe7a7](https://github.com/uniespacos/uniespacos/commit/3efe7a70abd657a58658c7b8874bfdedbf7f27f7)), closes [#265](https://github.com/uniespacos/uniespacos/issues/265)
* tratar sessão expirada em visita Inertia com reload completo ([#282](https://github.com/uniespacos/uniespacos/issues/282)) ([1af1aac](https://github.com/uniespacos/uniespacos/commit/1af1aacf0d98ed54d5f0007816c5a3de5d5cb7f9))
* Update .gitignore to include .gemini directory ([8af1bbb](https://github.com/uniespacos/uniespacos/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Update .gitignore to include .gemini directory ([9fbac1e](https://github.com/uniespacos/uniespacos/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Use docker compose wait for workspace service readiness ([3ba851e](https://github.com/uniespacos/uniespacos/commit/3ba851e289dcf1c55e9954deae09fc93812b1920))
* **vite:** point page entrypoint to presentation/pages ([5c0cfe6](https://github.com/uniespacos/uniespacos/commit/5c0cfe66da6b9fb3724c59bc78ada8e157cce5de))


### Miscellaneous Chores

* add queue-worker ([ee38933](https://github.com/uniespacos/uniespacos/commit/ee3893399e004bd32e6efbe390954e43a4febcb8))
* adicionar desabilitação de tipos explícitos do TypeScript em vários arquivos ([b093aed](https://github.com/uniespacos/uniespacos/commit/b093aed9f6d2767a7484294caaa3d449fc8df039))
* atualizar dependências e ajustar configurações do TypeScript ([dc1a58a](https://github.com/uniespacos/uniespacos/commit/dc1a58a2a1b05159682bca135cacc12243cb6a72))
* atualizar pacotes existentes e incluir layers, telescope, pint e larastan ao ambiente de desenvolvimento ([95b9c7f](https://github.com/uniespacos/uniespacos/commit/95b9c7f2514b3ef3bb35b26b88e239c070b7dbc8))
* **ci:** remover build de frontend órfão dos jobs de build da imagem ([#331](https://github.com/uniespacos/uniespacos/issues/331)) ([038c057](https://github.com/uniespacos/uniespacos/commit/038c0574fe345fded323ebdcfb0821456b23ba27))
* configuração do ambiente de desenvolvimento ([798e276](https://github.com/uniespacos/uniespacos/commit/798e276466f2b7ec3c7da8479644a9fb98d321a6))
* corrigindo dockerfile ([3d5bf14](https://github.com/uniespacos/uniespacos/commit/3d5bf14a6b53e4d83582cc9cb52ded5f4278c845))
* corrigindo env, ambiente dev ([5f59be1](https://github.com/uniespacos/uniespacos/commit/5f59be1a566f8a206f7c80d8186c788c99457b25))
* **deps:** add recharts for the reports dashboard ([d1cd1c9](https://github.com/uniespacos/uniespacos/commit/d1cd1c944eb3d2b6332218edf983a937139469b3))
* **deps:** install spatie/laravel-permission v6 ([75f9bb4](https://github.com/uniespacos/uniespacos/commit/75f9bb4b55fd553b017c12f3a992a8e494bec8b9))
* **deps:** update package-lock.json ([5760636](https://github.com/uniespacos/uniespacos/commit/5760636c92e5966d8a4f7ca42e2a9f1645773fa8))
* **develop:** release 1.3.0-rc ([5b6ffd1](https://github.com/uniespacos/uniespacos/commit/5b6ffd16701793c7fe9695df8647f15206f513be))
* **develop:** release 1.3.0-rc ([38fd635](https://github.com/uniespacos/uniespacos/commit/38fd6353ed09ced4c4848e91c5b78535510cb773))
* **develop:** release 1.3.0-rc.1 ([38b5f15](https://github.com/uniespacos/uniespacos/commit/38b5f15fe2d0f96d9e94c1832a7cf023cf582aac))
* **develop:** release 1.3.0-rc.1 ([934b0b2](https://github.com/uniespacos/uniespacos/commit/934b0b21f496803e271a12eb469da9f55501ced9))
* **develop:** release 1.3.0-rc.10 ([44c10e1](https://github.com/uniespacos/uniespacos/commit/44c10e18c708313c818b84b247901e83c04015bc))
* **develop:** release 1.3.0-rc.10 ([9e2735c](https://github.com/uniespacos/uniespacos/commit/9e2735cb03e98475c6bc7e7fb226e54ea2d2d3cc))
* **develop:** release 1.3.0-rc.11 ([#254](https://github.com/uniespacos/uniespacos/issues/254)) ([07b1515](https://github.com/uniespacos/uniespacos/commit/07b15158dc5572710d88b007da3d6a6727665586))
* **develop:** release 1.3.0-rc.12 ([#257](https://github.com/uniespacos/uniespacos/issues/257)) ([6078b95](https://github.com/uniespacos/uniespacos/commit/6078b958314123c1baa948821f200f09159b534f))
* **develop:** release 1.3.0-rc.13 ([#259](https://github.com/uniespacos/uniespacos/issues/259)) ([f9d16b6](https://github.com/uniespacos/uniespacos/commit/f9d16b651bd1eb2a5952c550f2083532900bfb40))
* **develop:** release 1.3.0-rc.14 ([#262](https://github.com/uniespacos/uniespacos/issues/262)) ([592c1bb](https://github.com/uniespacos/uniespacos/commit/592c1bb09953d05836941948a0839d18b0c2a7a7))
* **develop:** release 1.3.0-rc.15 ([#264](https://github.com/uniespacos/uniespacos/issues/264)) ([12b0be9](https://github.com/uniespacos/uniespacos/commit/12b0be92a5a26443924eb732602295c3094e4bba))
* **develop:** release 1.3.0-rc.16 ([#267](https://github.com/uniespacos/uniespacos/issues/267)) ([990a705](https://github.com/uniespacos/uniespacos/commit/990a7059ecef460016d125d8cbeefc9e3effec5b))
* **develop:** release 1.3.0-rc.17 ([#269](https://github.com/uniespacos/uniespacos/issues/269)) ([918663f](https://github.com/uniespacos/uniespacos/commit/918663fdfb6fd4a957bfebae07a7b277f77a8269))
* **develop:** release 1.3.0-rc.18 ([#271](https://github.com/uniespacos/uniespacos/issues/271)) ([165e81c](https://github.com/uniespacos/uniespacos/commit/165e81c5438886163b63f12c7712050a0b4cb9d7))
* **develop:** release 1.3.0-rc.19 ([#274](https://github.com/uniespacos/uniespacos/issues/274)) ([3714b87](https://github.com/uniespacos/uniespacos/commit/3714b87c292acacf62455c758132b3641523fd35))
* **develop:** release 1.3.0-rc.2 ([4083a88](https://github.com/uniespacos/uniespacos/commit/4083a880d7914e9be419bcfb86fffc65cfda0396))
* **develop:** release 1.3.0-rc.2 ([f3049f0](https://github.com/uniespacos/uniespacos/commit/f3049f04ac5d01a62a3251bb382dca3faf2987e9))
* **develop:** release 1.3.0-rc.20 ([#277](https://github.com/uniespacos/uniespacos/issues/277)) ([81ce246](https://github.com/uniespacos/uniespacos/commit/81ce246ef99177984556a418e8d9faa04059389b))
* **develop:** release 1.3.0-rc.21 ([#279](https://github.com/uniespacos/uniespacos/issues/279)) ([35b3915](https://github.com/uniespacos/uniespacos/commit/35b3915b2ae243c866f7c3c5c0db1dba2a11bad9))
* **develop:** release 1.3.0-rc.22 ([#281](https://github.com/uniespacos/uniespacos/issues/281)) ([ee79eb4](https://github.com/uniespacos/uniespacos/commit/ee79eb4346d67c6d608d4e4add070f36ed952b9a))
* **develop:** release 1.3.0-rc.23 ([#283](https://github.com/uniespacos/uniespacos/issues/283)) ([67fb347](https://github.com/uniespacos/uniespacos/commit/67fb347fb9e7eb7da0413b450e761d5c0aa33205))
* **develop:** release 1.3.0-rc.24 ([#285](https://github.com/uniespacos/uniespacos/issues/285)) ([88a2f16](https://github.com/uniespacos/uniespacos/commit/88a2f16b5da0c91271ff4fc4d3d7fd452790bab7))
* **develop:** release 1.3.0-rc.25 ([#289](https://github.com/uniespacos/uniespacos/issues/289)) ([075562e](https://github.com/uniespacos/uniespacos/commit/075562e3291e972bf8e4b7f02ea97f1bcb61f0fe))
* **develop:** release 1.3.0-rc.26 ([#292](https://github.com/uniespacos/uniespacos/issues/292)) ([51e0401](https://github.com/uniespacos/uniespacos/commit/51e0401822a185880ad5617da2a99cdc589eeddc))
* **develop:** release 1.3.0-rc.27 ([#294](https://github.com/uniespacos/uniespacos/issues/294)) ([358382a](https://github.com/uniespacos/uniespacos/commit/358382ad66f5d1049b0c02239c75b3496a0a563f))
* **develop:** release 1.3.0-rc.28 ([#296](https://github.com/uniespacos/uniespacos/issues/296)) ([5b838cd](https://github.com/uniespacos/uniespacos/commit/5b838cdbce1bcb42d177f3fc016cac1734c8cb9c))
* **develop:** release 1.3.0-rc.29 ([#300](https://github.com/uniespacos/uniespacos/issues/300)) ([9be032b](https://github.com/uniespacos/uniespacos/commit/9be032bbc1d7e96f3cb1416a98b7584b6d519cfc))
* **develop:** release 1.3.0-rc.3 ([3a705e6](https://github.com/uniespacos/uniespacos/commit/3a705e649188ecc19b46d0d9d5ccc6990df38454))
* **develop:** release 1.3.0-rc.3 ([8c3f550](https://github.com/uniespacos/uniespacos/commit/8c3f55038c12de47cb7aae5185f657d3a9428c17))
* **develop:** release 1.3.0-rc.30 ([#303](https://github.com/uniespacos/uniespacos/issues/303)) ([2a7c059](https://github.com/uniespacos/uniespacos/commit/2a7c05926b78c0df7a6471c3e98bc3686e2fba8c))
* **develop:** release 1.3.0-rc.31 ([#305](https://github.com/uniespacos/uniespacos/issues/305)) ([c74c634](https://github.com/uniespacos/uniespacos/commit/c74c634b819b0421452d40b98ae5f2eaa83a2833))
* **develop:** release 1.3.0-rc.32 ([#306](https://github.com/uniespacos/uniespacos/issues/306)) ([8a0f931](https://github.com/uniespacos/uniespacos/commit/8a0f9316d681a10b9424cfa6cc978d6ae186a489))
* **develop:** release 1.3.0-rc.33 ([#310](https://github.com/uniespacos/uniespacos/issues/310)) ([5759e32](https://github.com/uniespacos/uniespacos/commit/5759e323bdbd0f32a2fb8fe1df94289ab269e8bd))
* **develop:** release 1.3.0-rc.34 ([#312](https://github.com/uniespacos/uniespacos/issues/312)) ([3aa8099](https://github.com/uniespacos/uniespacos/commit/3aa8099b6a76086a37ad5b6483928dcb0b07ae77))
* **develop:** release 1.3.0-rc.35 ([#314](https://github.com/uniespacos/uniespacos/issues/314)) ([0b77f80](https://github.com/uniespacos/uniespacos/commit/0b77f800b0a9bc975e249b7e781161ced0398503))
* **develop:** release 1.3.0-rc.36 ([#317](https://github.com/uniespacos/uniespacos/issues/317)) ([6e0d676](https://github.com/uniespacos/uniespacos/commit/6e0d676df7d5b8671cd278b6465fbfdec8f94bcf))
* **develop:** release 1.3.0-rc.37 ([#319](https://github.com/uniespacos/uniespacos/issues/319)) ([bdcd71e](https://github.com/uniespacos/uniespacos/commit/bdcd71efdf30f1594708410477a5c6cbb29fb8ad))
* **develop:** release 1.3.0-rc.38 ([#320](https://github.com/uniespacos/uniespacos/issues/320)) ([aabdf77](https://github.com/uniespacos/uniespacos/commit/aabdf774cc1450f33e05355705f56cb316aee2b4))
* **develop:** release 1.3.0-rc.39 ([#324](https://github.com/uniespacos/uniespacos/issues/324)) ([3a87d43](https://github.com/uniespacos/uniespacos/commit/3a87d4321389d8563a5dceda8273d76800615cde))
* **develop:** release 1.3.0-rc.4 ([809ec30](https://github.com/uniespacos/uniespacos/commit/809ec30f168c2ef9bdfb495e4075fb2e784204a9))
* **develop:** release 1.3.0-rc.4 ([10fd9f4](https://github.com/uniespacos/uniespacos/commit/10fd9f43d0d753d004fe61d17569358bfd2488f6))
* **develop:** release 1.3.0-rc.40 ([#327](https://github.com/uniespacos/uniespacos/issues/327)) ([5670531](https://github.com/uniespacos/uniespacos/commit/56705317379d72ae5ea1af091d7f3b97f31edc56))
* **develop:** release 1.3.0-rc.41 ([#330](https://github.com/uniespacos/uniespacos/issues/330)) ([a2ec6f2](https://github.com/uniespacos/uniespacos/commit/a2ec6f2346f70ac6871cebac52616711dbe6dc52))
* **develop:** release 1.3.0-rc.42 ([#332](https://github.com/uniespacos/uniespacos/issues/332)) ([e1f046a](https://github.com/uniespacos/uniespacos/commit/e1f046abc72dc332e66261205254c28f1d355f8f))
* **develop:** release 1.3.0-rc.43 ([#334](https://github.com/uniespacos/uniespacos/issues/334)) ([4cdebcc](https://github.com/uniespacos/uniespacos/commit/4cdebcc1840bdc6abf16eef01369ad83cea569f4))
* **develop:** release 1.3.0-rc.44 ([#336](https://github.com/uniespacos/uniespacos/issues/336)) ([25eb425](https://github.com/uniespacos/uniespacos/commit/25eb42521bfc5704a647b31fb06fe8f1fb08a0e4))
* **develop:** release 1.3.0-rc.45 ([#339](https://github.com/uniespacos/uniespacos/issues/339)) ([854bf76](https://github.com/uniespacos/uniespacos/commit/854bf7675eed36aa23956e7b7cf6b5d6f6bd4662))
* **develop:** release 1.3.0-rc.46 ([#342](https://github.com/uniespacos/uniespacos/issues/342)) ([cc94670](https://github.com/uniespacos/uniespacos/commit/cc94670241d2bca30b88a1ab6f9d2932db470975))
* **develop:** release 1.3.0-rc.47 ([#345](https://github.com/uniespacos/uniespacos/issues/345)) ([ee11d43](https://github.com/uniespacos/uniespacos/commit/ee11d43970d417f86409f62c1c0cb852b0d70a28))
* **develop:** release 1.3.0-rc.48 ([#348](https://github.com/uniespacos/uniespacos/issues/348)) ([2098e5d](https://github.com/uniespacos/uniespacos/commit/2098e5dcad5df3ef068716bd4fb7939adaaf1880))
* **develop:** release 1.3.0-rc.49 ([#350](https://github.com/uniespacos/uniespacos/issues/350)) ([6cdd82b](https://github.com/uniespacos/uniespacos/commit/6cdd82bed3c781bbf01e16578fe862c4d0ae2e51))
* **develop:** release 1.3.0-rc.5 ([8aad934](https://github.com/uniespacos/uniespacos/commit/8aad9343e94297974bb450127d17f97bbbf3d459))
* **develop:** release 1.3.0-rc.5 ([ff58958](https://github.com/uniespacos/uniespacos/commit/ff589580835df9e63662e8b392e1da416e17286a))
* **develop:** release 1.3.0-rc.50 ([#354](https://github.com/uniespacos/uniespacos/issues/354)) ([e46be09](https://github.com/uniespacos/uniespacos/commit/e46be09707aea8986a6182c821ad7ea00942e6e2))
* **develop:** release 1.3.0-rc.6 ([baa85d0](https://github.com/uniespacos/uniespacos/commit/baa85d0889b7e6cf0e7610e0de74b9084c5e1339))
* **develop:** release 1.3.0-rc.6 ([b32e5d9](https://github.com/uniespacos/uniespacos/commit/b32e5d9312d0d59bd27f64c21853d99d4e81730d))
* **develop:** release 1.3.0-rc.7 ([34f6a81](https://github.com/uniespacos/uniespacos/commit/34f6a81d4fd16ac393800630f3fc71eae81957eb))
* **develop:** release 1.3.0-rc.7 ([e580709](https://github.com/uniespacos/uniespacos/commit/e5807092ccd37729bb6832b7f10ede0de8ff6a2d))
* **develop:** release 1.3.0-rc.8 ([3c06fab](https://github.com/uniespacos/uniespacos/commit/3c06fab465ebc5839d334ea2a321e76e75bf7a13))
* **develop:** release 1.3.0-rc.8 ([cf900e0](https://github.com/uniespacos/uniespacos/commit/cf900e0bb42223e7ec2e6c93278d304fe1388110))
* **develop:** release 1.3.0-rc.9 ([99c0181](https://github.com/uniespacos/uniespacos/commit/99c01813e7083cc9eb2f54e438a2a3cbaf103dfa))
* **develop:** release 1.3.0-rc.9 ([7a90dac](https://github.com/uniespacos/uniespacos/commit/7a90dac706bda8ebff17f316a3d2116911f95d52))
* **docker:** enable gd extension in dev php images ([0d56d4e](https://github.com/uniespacos/uniespacos/commit/0d56d4eb31c056fc8ea2d5398f37f76e77732d60))
* elevar rigor de lint/análise estática e proibir comentário inline redundante ([#288](https://github.com/uniespacos/uniespacos/issues/288)) ([983277a](https://github.com/uniespacos/uniespacos/commit/983277ab7e561b9f96710393e3a8b1e1000579fc))
* fix pint issues ([44531a9](https://github.com/uniespacos/uniespacos/commit/44531a9b5cce22cd0a0d0dada68a3f5ad29a1fb6))
* ignore local tooling artifacts ([ecad18a](https://github.com/uniespacos/uniespacos/commit/ecad18a3b4b5fe6b521c807cf65f2bc6eb200d4a))
* **main:** release 1.1.0 ([#214](https://github.com/uniespacos/uniespacos/issues/214)) ([26f6917](https://github.com/uniespacos/uniespacos/commit/26f691743df05e44ee10056922f0bf337812eed4))
* **main:** release 1.2.0 ([#216](https://github.com/uniespacos/uniespacos/issues/216)) ([28edd53](https://github.com/uniespacos/uniespacos/commit/28edd53e251212471c5e34bd053ea0fee290c8e1))
* **main:** release 1.2.1 ([#218](https://github.com/uniespacos/uniespacos/issues/218)) ([85fb2b0](https://github.com/uniespacos/uniespacos/commit/85fb2b0f5d4c11a28e9d110ae3ede1f59bfdba85))
* **main:** release 1.2.2 ([f318b96](https://github.com/uniespacos/uniespacos/commit/f318b962a4f050507315f7627e46471f06542a5a))
* **main:** release 1.2.2 ([edacd5e](https://github.com/uniespacos/uniespacos/commit/edacd5ecec2df436ce1acde5fd12306cb63e12dd))
* **main:** release 1.2.3 ([c19b91d](https://github.com/uniespacos/uniespacos/commit/c19b91d0352826211db1b5b707e2038b3cd5586a))
* **main:** release 1.2.3 ([5d5fa27](https://github.com/uniespacos/uniespacos/commit/5d5fa27dae64acd5b7d985844490350294591e0d))
* **refactor:** update implementation plan with TS resolution and phases ([8d808bc](https://github.com/uniespacos/uniespacos/commit/8d808bc0d992264461e067ae5916ec466044edc0))
* removendo actions gemini-cli ([d1f1d67](https://github.com/uniespacos/uniespacos/commit/d1f1d67ea64eabaeab12e04d9f027b02fbe725f7))
* remover documentação morta e duplicada ([#293](https://github.com/uniespacos/uniespacos/issues/293)) ([55399fc](https://github.com/uniespacos/uniespacos/commit/55399fcc3d6974f3c913b1b37f4302afc20439a0))
* remover eventos de pull_request e branches desnecessários do workflow de validação de produção ([a51e8b6](https://github.com/uniespacos/uniespacos/commit/a51e8b6da733f821a1b9eb016d4b1cba8ac4c4ff))
* reorganizar .env.example e documentar secrets de deploy ([#295](https://github.com/uniespacos/uniespacos/issues/295)) ([466f550](https://github.com/uniespacos/uniespacos/commit/466f5502794bc75524e2841f528461434a534d2c))
* **seeders:** seed named test users for institucional, gestor, comum ([dda397a](https://github.com/uniespacos/uniespacos/commit/dda397a6ce454ae8ff285dd85cc237099ddd1cda))
* subindo primeira versão ([559122a](https://github.com/uniespacos/uniespacos/commit/559122a5d79445412efc45adb9d5c996eb7e7a67))
* update dependencies ([63b880e](https://github.com/uniespacos/uniespacos/commit/63b880e51ce421f082eee2c1b38ca9e50f9a6eaa))
* update dependencies and clean up code ([4e0d2c1](https://github.com/uniespacos/uniespacos/commit/4e0d2c108ba2336496776308a9f78ff2bb0d149f))
* update docs ([#118](https://github.com/uniespacos/uniespacos/issues/118)) ([e0507f0](https://github.com/uniespacos/uniespacos/commit/e0507f0ea8ce9833167ab9d77f454ad99548e1a7))
* update npm dependencies ([55a549e](https://github.com/uniespacos/uniespacos/commit/55a549ecf3d2016684c87f78c4ec93cea12a7f3c))

## [1.3.0-rc.50](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.49...v1.3.0-rc.50) (2026-08-23)


### Bug Fixes

* improve type safety in calendar-slot-cell with explicit boolean comparisons ([#353](https://github.com/uniespacos/uniespacos/issues/353)) ([c9ddf2a](https://github.com/uniespacos/uniespacos/commit/c9ddf2a01802154987e86f9bdcd7fc8ff80fa572))

## [1.3.0-rc.49](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.48...v1.3.0-rc.49) (2026-08-23)


### Bug Fixes

* melhora contraste e clareza dos slots de horário no calendário ([#349](https://github.com/uniespacos/uniespacos/issues/349)) ([0053c48](https://github.com/uniespacos/uniespacos/commit/0053c48a2e1b454138081034410f05e49f4b1812))

## [1.3.0-rc.48](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.47...v1.3.0-rc.48) (2026-08-23)


### Bug Fixes

* adiciona declare(strict_types=1) na migration de revogação de permissão ([#347](https://github.com/uniespacos/uniespacos/issues/347)) ([f234e23](https://github.com/uniespacos/uniespacos/commit/f234e2360c343a0449baa1f951b20494d7290127))

## [1.3.0-rc.47](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.46...v1.3.0-rc.47) (2026-08-23)


### Bug Fixes

* admin não gerencia mais reservas de terceiros (cancelamento) ([#344](https://github.com/uniespacos/uniespacos/issues/344)) ([a6c69df](https://github.com/uniespacos/uniespacos/commit/a6c69df0fb80d8a40fa306339562cd199dc66de4))

## [1.3.0-rc.46](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.45...v1.3.0-rc.46) (2026-08-23)


### Bug Fixes

* **echo:** parametrizar tipos e eliminar suppressões de eslint ([#341](https://github.com/uniespacos/uniespacos/issues/341)) ([4ac7692](https://github.com/uniespacos/uniespacos/commit/4ac7692216b984c1e8ab8047169ba40e405bc6ce))

## [1.3.0-rc.45](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.44...v1.3.0-rc.45) (2026-08-23)


### Features

* Fase 4 - Enriquecimento de canais WebSocket e atualização em tempo real de espaços ([#338](https://github.com/uniespacos/uniespacos/issues/338)) ([197b202](https://github.com/uniespacos/uniespacos/commit/197b2022c5dbdaba35b9e71ecd7df23bcf0488c9))

## [1.3.0-rc.44](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.43...v1.3.0-rc.44) (2026-08-23)


### Features

* registry singleton de canais Echo com migração de consumidores (GAP-11, Fase 3) ([8c4bb98](https://github.com/uniespacos/uniespacos/commit/8c4bb9867150626d0715163c5fda09a3262e6ab1))

## [1.3.0-rc.43](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.42...v1.3.0-rc.43) (2026-08-23)


### Features

* add agent infrastructure, project documentation, and development conventions for UniEspaços ([#333](https://github.com/uniespacos/uniespacos/issues/333)) ([aac8dbf](https://github.com/uniespacos/uniespacos/commit/aac8dbf1b1d9278ed0c70e73da2f738b13faf4f7))

## [1.3.0-rc.42](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.41...v1.3.0-rc.42) (2026-08-23)


### Miscellaneous Chores

* **ci:** remover build de frontend órfão dos jobs de build da imagem ([#331](https://github.com/uniespacos/uniespacos/issues/331)) ([038c057](https://github.com/uniespacos/uniespacos/commit/038c0574fe345fded323ebdcfb0821456b23ba27))

## [1.3.0-rc.41](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.40...v1.3.0-rc.41) (2026-08-23)


### Bug Fixes

* gerar e-mail com entropia real em UserFactory para evitar colisão entre testes ([#328](https://github.com/uniespacos/uniespacos/issues/328)) ([cca81aa](https://github.com/uniespacos/uniespacos/commit/cca81aa5981bfa86073d56f816a9a8be3dfef711))

## [1.3.0-rc.40](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.39...v1.3.0-rc.40) (2026-08-23)


### Features

* auto-reload da agenda para qualquer usuário (GAP-11, fase 1) ([#326](https://github.com/uniespacos/uniespacos/issues/326)) ([f9c03af](https://github.com/uniespacos/uniespacos/commit/f9c03aff9698a463619b77effac850ebb5ffa135))

## [1.3.0-rc.39](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.38...v1.3.0-rc.39) (2026-08-23)


### Features

* [#106](https://github.com/uniespacos/uniespacos/issues/106) — dia da semana nos headers de turno ([#323](https://github.com/uniespacos/uniespacos/issues/323)) ([c52b4e7](https://github.com/uniespacos/uniespacos/commit/c52b4e7cc226e0edee16991c2d0251aac36a3a7b))

## [1.3.0-rc.38](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.37...v1.3.0-rc.38) (2026-08-23)


### Bug Fixes

* corrige estilo de código no UpdateReservaJob (Pint) ([fe74b12](https://github.com/uniespacos/uniespacos/commit/fe74b121137166fcda6a41cede75b4eff2d3f8bd))

## [1.3.0-rc.37](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.36...v1.3.0-rc.37) (2026-08-23)


### Bug Fixes

* remove gap 01 obsolete ([#318](https://github.com/uniespacos/uniespacos/issues/318)) ([b7404ab](https://github.com/uniespacos/uniespacos/commit/b7404abe9b17635902b0fe533b218475f8dfcd67))

## [1.3.0-rc.36](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.35...v1.3.0-rc.36) (2026-08-23)


### Bug Fixes

* remover hook obsoleto useReservationValidation de AvaliarReservaPage ([#316](https://github.com/uniespacos/uniespacos/issues/316)) ([f1609fa](https://github.com/uniespacos/uniespacos/commit/f1609fa6793d374cffc04c05fa33a74076b252ad))

## [1.3.0-rc.35](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.34...v1.3.0-rc.35) (2026-08-23)


### Features

* despachar ValidateReservationConflictsJob ao final de UpdateReservaJob ([#313](https://github.com/uniespacos/uniespacos/issues/313)) ([2202940](https://github.com/uniespacos/uniespacos/commit/2202940a60a9707a8ff7cfbcee08229c3a1660df))

## [1.3.0-rc.34](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.33...v1.3.0-rc.34) (2026-08-23)


### Bug Fixes

* **#255:** recalcular data_inicial/data_final no escopo single ([fa758ae](https://github.com/uniespacos/uniespacos/commit/fa758ae39539fb4c112786da33e42cca877f78d9))

## [1.3.0-rc.33](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.32...v1.3.0-rc.33) (2026-08-23)


### Bug Fixes

* corrigir erros ESLint no teste e componentes React ([#309](https://github.com/uniespacos/uniespacos/issues/309)) ([e6b64ff](https://github.com/uniespacos/uniespacos/commit/e6b64ff751e4b767e033fa1a7dba2316127fb87c))

## [1.3.0-rc.32](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.31...v1.3.0-rc.32) (2026-08-23)


### Features

* acompanhamento em tempo real de reservas na agenda do espaço ([9f00dec](https://github.com/uniespacos/uniespacos/commit/9f00decc9a842b2e831c4e1440dddf0a0fb6d189))


### Bug Fixes

* modal branco ao criar reserva e calendário sem atualização em tempo real ([#307](https://github.com/uniespacos/uniespacos/issues/307)) ([9058b73](https://github.com/uniespacos/uniespacos/commit/9058b737cde9a47beb0b9508d9df1795fe3cf4f4))

## [1.3.0-rc.31](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.30...v1.3.0-rc.31) (2026-08-22)


### Features

* disparar evento Reverb ao término de ValidateReservationConflictsJob ([f2d7dd0](https://github.com/uniespacos/uniespacos/commit/f2d7dd05fc7ad6d1f895dbe80814f097c07552b7))
* implementar auto-reload em AvaliarReservaPage ao término de validação de conflitos ([11f5999](https://github.com/uniespacos/uniespacos/commit/11f59996d408993a625dbd94dedca799145ecc7a))

## [1.3.0-rc.30](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.29...v1.3.0-rc.30) (2026-08-22)


### Features

* GAP-03 com validação de autorização + UX de contadores ([#302](https://github.com/uniespacos/uniespacos/issues/302)) ([61e3c9a](https://github.com/uniespacos/uniespacos/commit/61e3c9ab371cf56c59752b93f00eb27563e6f65d))

## [1.3.0-rc.29](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.28...v1.3.0-rc.29) (2026-08-22)


### Bug Fixes

* impedir ressurreição de reserva arquivada em avaliação ([#265](https://github.com/uniespacos/uniespacos/issues/265)) ([#299](https://github.com/uniespacos/uniespacos/issues/299)) ([5161d2b](https://github.com/uniespacos/uniespacos/commit/5161d2bcc3eac1d7a5a94c2452967d184dba8b64))

## [1.3.0-rc.28](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.27...v1.3.0-rc.28) (2026-08-22)


### Miscellaneous Chores

* reorganizar .env.example e documentar secrets de deploy ([#295](https://github.com/uniespacos/uniespacos/issues/295)) ([466f550](https://github.com/uniespacos/uniespacos/commit/466f5502794bc75524e2841f528461434a534d2c))

## [1.3.0-rc.27](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.26...v1.3.0-rc.27) (2026-08-22)


### Miscellaneous Chores

* remover documentação morta e duplicada ([#293](https://github.com/uniespacos/uniespacos/issues/293)) ([55399fc](https://github.com/uniespacos/uniespacos/commit/55399fcc3d6974f3c913b1b37f4302afc20439a0))

## [1.3.0-rc.26](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.25...v1.3.0-rc.26) (2026-08-22)


### Bug Fixes

* corrigir eslint-suppressions.json órfão que quebrava o CI/CD Staging ([#291](https://github.com/uniespacos/uniespacos/issues/291)) ([f6293db](https://github.com/uniespacos/uniespacos/commit/f6293db67dc7d689dd0a0e7e24f550637f9d8254))

## [1.3.0-rc.25](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.24...v1.3.0-rc.25) (2026-08-22)


### Miscellaneous Chores

* elevar rigor de lint/análise estática e proibir comentário inline redundante ([#288](https://github.com/uniespacos/uniespacos/issues/288)) ([983277a](https://github.com/uniespacos/uniespacos/commit/983277ab7e561b9f96710393e3a8b1e1000579fc))

## [1.3.0-rc.24](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.23...v1.3.0-rc.24) (2026-08-22)


### Bug Fixes

* tratar reserva arquivada como estado terminal na avaliação ([#284](https://github.com/uniespacos/uniespacos/issues/284)) ([3efe7a7](https://github.com/uniespacos/uniespacos/commit/3efe7a70abd657a58658c7b8874bfdedbf7f27f7)), closes [#265](https://github.com/uniespacos/uniespacos/issues/265)

## [1.3.0-rc.23](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.22...v1.3.0-rc.23) (2026-08-22)


### Bug Fixes

* tratar sessão expirada em visita Inertia com reload completo ([#282](https://github.com/uniespacos/uniespacos/issues/282)) ([1af1aac](https://github.com/uniespacos/uniespacos/commit/1af1aacf0d98ed54d5f0007816c5a3de5d5cb7f9))

## [1.3.0-rc.22](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.21...v1.3.0-rc.22) (2026-08-22)


### Bug Fixes

* recolher filtros avançados da busca de espaços no mobile ([#280](https://github.com/uniespacos/uniespacos/issues/280)) ([3e2649a](https://github.com/uniespacos/uniespacos/commit/3e2649a2faaa864bfd08560ca88c24206e86bb17))

## [1.3.0-rc.21](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.20...v1.3.0-rc.21) (2026-08-22)


### Bug Fixes

* remover cards de status de reservas do dashboard do usuário comum ([#278](https://github.com/uniespacos/uniespacos/issues/278)) ([678eb12](https://github.com/uniespacos/uniespacos/commit/678eb123ed2b6bf957642b5f1c858c35e5cea453))

## [1.3.0-rc.20](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.19...v1.3.0-rc.20) (2026-08-22)


### Features

* tornar fluxo do usuário comum mais direto até a reserva ([#276](https://github.com/uniespacos/uniespacos/issues/276)) ([7da06da](https://github.com/uniespacos/uniespacos/commit/7da06da6e46f981d7f6d5f795ed4e8d475345444))

## [1.3.0-rc.19](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.18...v1.3.0-rc.19) (2026-08-22)


### Bug Fixes

* padronizar arquitetura frontend e unificar filtro de espacos ([#273](https://github.com/uniespacos/uniespacos/issues/273)) ([aecbb0e](https://github.com/uniespacos/uniespacos/commit/aecbb0ecf0e30c0ab5c5023bff69d226226d982b))

## [1.3.0-rc.18](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.17...v1.3.0-rc.18) (2026-08-22)


### Bug Fixes

* otimizar Gerenciar Usuarios, corrigir N+1 de favoritos e mapear nome do andar ([#270](https://github.com/uniespacos/uniespacos/issues/270)) ([238cf75](https://github.com/uniespacos/uniespacos/commit/238cf75ccdf9741d45e317f4526e0db67e018b0f))

## [1.3.0-rc.17](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.16...v1.3.0-rc.17) (2026-08-21)


### Bug Fixes

* ajustando identidade visual e correções de performace ([#268](https://github.com/uniespacos/uniespacos/issues/268)) ([1b11e12](https://github.com/uniespacos/uniespacos/commit/1b11e12b89dfac2ff2f2eae635618371fd7b19d3))

## [1.3.0-rc.16](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.15...v1.3.0-rc.16) (2026-08-21)


### Bug Fixes

* separar arquivamento da situacao no filtro de reservas ([#266](https://github.com/uniespacos/uniespacos/issues/266)) ([8f180f0](https://github.com/uniespacos/uniespacos/commit/8f180f07237ada5910bede80a60dbe5497c3300f)), closes [#108](https://github.com/uniespacos/uniespacos/issues/108)

## [1.3.0-rc.15](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.14...v1.3.0-rc.15) (2026-08-20)


### Bug Fixes

* padronizar envelope de erro JSON e logging da aplicacao ([#263](https://github.com/uniespacos/uniespacos/issues/263)) ([a504887](https://github.com/uniespacos/uniespacos/commit/a504887ac0c60fa6aaffbe31a6aaba1eee49fba0))

## [1.3.0-rc.14](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.13...v1.3.0-rc.14) (2026-08-20)


### Bug Fixes

* exibir modulo e andar na listagem de reservas ([#261](https://github.com/uniespacos/uniespacos/issues/261)) ([4cd67ea](https://github.com/uniespacos/uniespacos/commit/4cd67ea613dc4f11053dad8d85f62c78bfff4c7b)), closes [#105](https://github.com/uniespacos/uniespacos/issues/105)

## [1.3.0-rc.13](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.12...v1.3.0-rc.13) (2026-08-20)


### Bug Fixes

* corrigindo ordem de gestores turno ([#258](https://github.com/uniespacos/uniespacos/issues/258)) ([4374bcd](https://github.com/uniespacos/uniespacos/commit/4374bcdafb88fd4802d83dc53d09cd3df8a1b2d7))

## [1.3.0-rc.12](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.11...v1.3.0-rc.12) (2026-08-20)


### Bug Fixes

* issue semana reserva notificacao ([#256](https://github.com/uniespacos/uniespacos/issues/256)) ([3b62a3e](https://github.com/uniespacos/uniespacos/commit/3b62a3e54de4bca11623dc54b0cd0c5db1b9adab))

## [1.3.0-rc.11](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.10...v1.3.0-rc.11) (2026-08-20)


### Bug Fixes

* solving idor reserva authorization ([#253](https://github.com/uniespacos/uniespacos/issues/253)) ([4a59670](https://github.com/uniespacos/uniespacos/commit/4a59670a21d2b847f6ebce9d0d15586b08d8b676))

## [1.3.0-rc.10](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.9...v1.3.0-rc.10) (2026-08-16)


### Bug Fixes

* **container:** bind all repository interfaces in AppServiceProvider ([042096a](https://github.com/uniespacos/uniespacos/commit/042096a9c1dab32d8a892a3733dbfa51b8df017c))
* **container:** bind all repository interfaces in AppServiceProvider ([cb88e04](https://github.com/uniespacos/uniespacos/commit/cb88e04fadfcb351f2f5d858ee754d4040a963ab))

## [1.3.0-rc.9](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.8...v1.3.0-rc.9) (2026-08-15)


### Bug Fixes

* **docker:** publish staging web port to match Cloudflare Tunnel target ([4431289](https://github.com/uniespacos/uniespacos/commit/443128983e1da43c0ab772952948d3cb879d5156))
* **docker:** publish staging web port to match Cloudflare Tunnel target ([b7219c6](https://github.com/uniespacos/uniespacos/commit/b7219c64fa9f4872cbd66110d027ed57bd2e42b3))

## [1.3.0-rc.8](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.7...v1.3.0-rc.8) (2026-08-15)


### Bug Fixes

* **docker:** give staging its own cert-free Caddy config ([3e8b169](https://github.com/uniespacos/uniespacos/commit/3e8b169648893190c3ee9641a336713796dd97a7))
* **docker:** give staging its own cert-free Caddy config ([8369e63](https://github.com/uniespacos/uniespacos/commit/8369e634c7c69719d0b90bb8f65cf18923d907c7))

## [1.3.0-rc.7](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.6...v1.3.0-rc.7) (2026-08-15)


### Bug Fixes

* **docker:** correct default GHCR image path in compose.prod.yml ([ff32751](https://github.com/uniespacos/uniespacos/commit/ff32751b4b4e069293548fa9433292b6703f1bec))
* **docker:** correct default GHCR image path in compose.prod.yml ([7bef57d](https://github.com/uniespacos/uniespacos/commit/7bef57d51d14577a6966eb13cc6562ea8a005b7c))

## [1.3.0-rc.6](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.5...v1.3.0-rc.6) (2026-08-15)


### Bug Fixes

* **ci:** use cloudflared-recognized env vars for Access service token auth ([c4288b9](https://github.com/uniespacos/uniespacos/commit/c4288b90cc4a354cd641a073ed1abaeeb52202bf))
* **ci:** use cloudflared-recognized env vars for Access service token auth ([7c20b8e](https://github.com/uniespacos/uniespacos/commit/7c20b8ea9bd23c5ec17129f30f5c1a3e2ea5720b))

## [1.3.0-rc.5](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.4...v1.3.0-rc.5) (2026-08-15)


### Bug Fixes

* **style:** use imported Telescope provider class per Pint fully_qualified_strict_types ([c1a298c](https://github.com/uniespacos/uniespacos/commit/c1a298c13cbb4014e1be930a97fb158a20c9226c))
* **style:** use imported Telescope provider class per Pint fully_qualified_strict_types ([ece021e](https://github.com/uniespacos/uniespacos/commit/ece021e440fc87090076b2d3efa74dc9884695e7))

## [1.3.0-rc.4](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.3...v1.3.0-rc.4) (2026-08-15)


### Bug Fixes

* **ci:** skip TelescopeServiceProvider when telescope package is absent ([accf075](https://github.com/uniespacos/uniespacos/commit/accf075c5bf5a1de2a03bfa8a45f17c878536aa4))
* **ci:** skip TelescopeServiceProvider when telescope package is absent ([af903ab](https://github.com/uniespacos/uniespacos/commit/af903ab00d29ac45e5f1a03d5cc5e0bcc2eba109))

## [1.3.0-rc.3](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.2...v1.3.0-rc.3) (2026-08-15)


### Features

* **reservas:** forbid duplicated horarios at the database level ([aed5d72](https://github.com/uniespacos/uniespacos/commit/aed5d72617d8062260f4e64d52c118366cdd288c))

## [1.3.0-rc.2](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc.1...v1.3.0-rc.2) (2026-08-15)


### Bug Fixes

* expansao dupla recorrencia ([13c42f3](https://github.com/uniespacos/uniespacos/commit/13c42f31c145e828e0a911abb214f45dfdbb3804))

## [1.3.0-rc.1](https://github.com/uniespacos/uniespacos/compare/v1.3.0-rc...v1.3.0-rc.1) (2026-08-15)


### Bug Fixes

* **ci:** trigger staging pipeline only on staging tags ([cbc4e0c](https://github.com/uniespacos/uniespacos/commit/cbc4e0c8086c8480d1bfd23a8c001e06008fb4a8))

## [1.3.0-rc](https://github.com/uniespacos/uniespacos/compare/v1.2.3...v1.3.0-rc) (2026-08-15)


### Features

* add multi-stage production Dockerfile for PHP-FPM with frontend asset build ([63e0d31](https://github.com/uniespacos/uniespacos/commit/63e0d31c4e0dc67c0dbf5ef67f8b79975b0239e6))
* **auth:** add Role model with is_system deletion guard ([d9a03ee](https://github.com/uniespacos/uniespacos/commit/d9a03ee0fd984ff4cdbdf4cfe8f93a416320e9e4))
* **db:** add migrations for spatie permissions and migrate users ([1da06d3](https://github.com/uniespacos/uniespacos/commit/1da06d345c604e35743e129e8b9c56fef50a963f))
* **frontend:** centralize permission constants and consume roles via Inertia ([0c1dfda](https://github.com/uniespacos/uniespacos/commit/0c1dfdaa57d34114b32bca3abd6d28eb40e71203))
* general reports ([8d02e3b](https://github.com/uniespacos/uniespacos/commit/8d02e3b4eb427710cd558ca3ca258015cff3b4c6))
* **permissions:** add reports permissions to catalog ([7501d82](https://github.com/uniespacos/uniespacos/commit/7501d82383bfab1b327f5728a95218be2b2a1c88))
* **permissions:** expand catalog with roles management permissions ([de5c4cd](https://github.com/uniespacos/uniespacos/commit/de5c4cd4c22642b789f777cee8f963770d850d8a))
* **refactor:** Phase 1 - Domain Removal & Presentation Setup ([8d48f8e](https://github.com/uniespacos/uniespacos/commit/8d48f8e49d2e7f1e25f5fe8b2676788ac968226f))
* **refactor:** Phase 1 - Foundation & Shared Abstractions ([132665e](https://github.com/uniespacos/uniespacos/commit/132665e303a982a81abe7f9b4d43d792434834fc))
* **refactor:** Phase 2 - Atomic UI Migration & Component Re-mapping ([a783a47](https://github.com/uniespacos/uniespacos/commit/a783a473aae75040238990b7a7c6cea84407ac0f))
* **refactor:** Phase 2 - Pilot Feature Reservas (Minhas Reservas) ([b5f46b3](https://github.com/uniespacos/uniespacos/commit/b5f46b3d1caba72a3fa8f4a2de35e25f1b4b7f95))
* **refactor:** Phase 3 - Reservas Gestor & Evaluation Screens ([97b290a](https://github.com/uniespacos/uniespacos/commit/97b290a0cd8d482156592ebbbe2ade4f462f242a))
* **refactor:** Phase 4 - Espacos & Favoritos Features ([4106135](https://github.com/uniespacos/uniespacos/commit/4106135f09f9d04efbf54d4fa0c42ecc20ce2b41))
* **refactor:** Phase 5 - Administrativo & Settings Refactoring ([5b25b05](https://github.com/uniespacos/uniespacos/commit/5b25b05077c29cf9e31a175b53913aa4d825c1b8))
* **refactor:** Phase 6 - Backend REST API Transition & Swap ([8bd4d93](https://github.com/uniespacos/uniespacos/commit/8bd4d932a0eced27e2017acca0fa9d801b9be401))
* **relatorios:** add dashboard UI with charts and usable filters ([8d79c72](https://github.com/uniespacos/uniespacos/commit/8d79c722d2f1e368bf539af98cc1c12b247d9e8d))
* **relatorios:** add general reports module ([b566b19](https://github.com/uniespacos/uniespacos/commit/b566b1995bf59487003b17c9bc860d9ef8245ca6))
* **relatorios:** serve report data for on-screen exploration ([cdf70f6](https://github.com/uniespacos/uniespacos/commit/cdf70f62edb19a9dac3c57cfd1975e836168abfd))
* **roles-ui:** add roles management page and direct permissions tab ([439f4ee](https://github.com/uniespacos/uniespacos/commit/439f4ee87462c365dbcce8db92e6c2f9a0219d47))
* **roles:** add backend layers for granular role and permission CRUD ([14a412d](https://github.com/uniespacos/uniespacos/commit/14a412da0e41762f59a16a6014bd7137d75b5856))


### Bug Fixes

* **ci:** create and migrate the dedicated test database ([cd4a467](https://github.com/uniespacos/uniespacos/commit/cd4a467ea40f8222ffa4d63f866e84eebad002ab))
* **ci:** use prerelease versioning strategy for staging releases ([70224b7](https://github.com/uniespacos/uniespacos/commit/70224b76ff8a1c68b56aa839946b0d761675da46))
* **relatorios:** base occupancy rate on distinct slots ([4a11285](https://github.com/uniespacos/uniespacos/commit/4a11285803b88c2e4e58bd21174218c93648983b))
* **tests:** run the suite against a dedicated database ([f9a86d0](https://github.com/uniespacos/uniespacos/commit/f9a86d014013e482d4dd299f30a241cc875db081))
* **vite:** point page entrypoint to presentation/pages ([5c0cfe6](https://github.com/uniespacos/uniespacos/commit/5c0cfe66da6b9fb3724c59bc78ada8e157cce5de))


### Miscellaneous Chores

* atualizar pacotes existentes e incluir layers, telescope, pint e larastan ao ambiente de desenvolvimento ([95b9c7f](https://github.com/uniespacos/uniespacos/commit/95b9c7f2514b3ef3bb35b26b88e239c070b7dbc8))
* **deps:** add recharts for the reports dashboard ([d1cd1c9](https://github.com/uniespacos/uniespacos/commit/d1cd1c944eb3d2b6332218edf983a937139469b3))
* **deps:** install spatie/laravel-permission v6 ([75f9bb4](https://github.com/uniespacos/uniespacos/commit/75f9bb4b55fd553b017c12f3a992a8e494bec8b9))
* **docker:** enable gd extension in dev php images ([0d56d4e](https://github.com/uniespacos/uniespacos/commit/0d56d4eb31c056fc8ea2d5398f37f76e77732d60))
* fix pint issues ([44531a9](https://github.com/uniespacos/uniespacos/commit/44531a9b5cce22cd0a0d0dada68a3f5ad29a1fb6))
* ignore local tooling artifacts ([ecad18a](https://github.com/uniespacos/uniespacos/commit/ecad18a3b4b5fe6b521c807cf65f2bc6eb200d4a))
* **refactor:** update implementation plan with TS resolution and phases ([8d808bc](https://github.com/uniespacos/uniespacos/commit/8d808bc0d992264461e067ae5916ec466044edc0))
* removendo actions gemini-cli ([d1f1d67](https://github.com/uniespacos/uniespacos/commit/d1f1d67ea64eabaeab12e04d9f027b02fbe725f7))
* **seeders:** seed named test users for institucional, gestor, comum ([dda397a](https://github.com/uniespacos/uniespacos/commit/dda397a6ce454ae8ff285dd85cc237099ddd1cda))
* update dependencies ([63b880e](https://github.com/uniespacos/uniespacos/commit/63b880e51ce421f082eee2c1b38ca9e50f9a6eaa))

## [1.2.3](https://github.com/uniespacos/app/compare/v1.2.2...v1.2.3) (2026-03-09)


### Bug Fixes

* corrigir nome do container de app no health check do script de deploy ([a909c22](https://github.com/uniespacos/app/commit/a909c2268187d25ec6d6eae7b6f2adc29e9cc2f8))

## [1.2.2](https://github.com/uniespacos/app/compare/v1.2.1...v1.2.2) (2026-03-09)


### Bug Fixes

* ajustar caminhos de certificados e habilitar tags semver ([#219](https://github.com/uniespacos/app/issues/219)) ([1764be5](https://github.com/uniespacos/app/commit/1764be5087d885ba2f3ac0e74f8c12c6f8badc08))

## [1.2.1](https://github.com/uniespacos/app/compare/v1.2.0...v1.2.1) (2026-03-09)


### Bug Fixes

* **ci:** Restructure CI/CD for production with Caddy configuration and scripts ([#217](https://github.com/uniespacos/app/issues/217)) ([d07a85e](https://github.com/uniespacos/app/commit/d07a85e6fa12cccb4008210a11cfff12c6a780ed))

## [1.2.0](https://github.com/uniespacos/app/compare/v1.1.0...v1.2.0) (2026-03-09)


### Features

* add bloco de horarios corretos ([572b8f6](https://github.com/uniespacos/app/commit/572b8f6cd8ea35b63f88f57b983f399b11d22499))
* add botão para navegar para semana atual ([7b14d27](https://github.com/uniespacos/app/commit/7b14d2714c888655c8717d16f92b7a439d96a030))
* add componentes e reformulando tela de cadastro de espaço, atualizando tabela do banco ([2be0ad2](https://github.com/uniespacos/app/commit/2be0ad25e2656d36a1c54f48a396061f2236fb35))
* add descricao ao espaco ([94809c3](https://github.com/uniespacos/app/commit/94809c33456a2a6ff82790bf7c180a77903a6dff))
* add favicon ([bc4f51b](https://github.com/uniespacos/app/commit/bc4f51bccf0eeee399f1b12a3b6330df7e0690b5))
* add favicon ([9640155](https://github.com/uniespacos/app/commit/964015524f7f7de9562131fb066c20fac2852838))
* add filtro e alterando types no front ([226b6b8](https://github.com/uniespacos/app/commit/226b6b8a2c5ad3380ac5b376836d837b4a8db196))
* add local br, populando banco com horarios de reserva, ([ab3e24d](https://github.com/uniespacos/app/commit/ab3e24df35a88faa03fec30cc8f501edf2e9381f))
* add Portainer deployment workflow ([2a353f1](https://github.com/uniespacos/app/commit/2a353f1d0a8dd1324d4f5383fcc5c490ce502436))
* add unidade_id e modulo_id as interfaces ([59dde78](https://github.com/uniespacos/app/commit/59dde7895588b33942f5346882782e4a68897e63))
* Add UniEspaços DevOps specialist skill documentation ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços DevOps specialist skill documentation ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Add UniEspaços documentation updater skill documentation ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços documentation updater skill documentation ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Add UniEspaços full-stack developer skill documentation ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços full-stack developer skill documentation ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* adequando telas para nova logica, e componentizando AgendaEspaço ([8da6520](https://github.com/uniespacos/app/commit/8da652022b6800291939107f7c21557c8e710ba3))
* adicionando botão e modal de confirmação para exclusão de espaço, e corrigindo erros de tipagem ([4c95242](https://github.com/uniespacos/app/commit/4c95242a6543b82758ae53a9819bbfe59f46a4f4))
* adicionando campo de seleção form ([0ac501a](https://github.com/uniespacos/app/commit/0ac501ae9a4bbb1c99a8d2bfa880e9ff0eb228ad))
* adicionando campos a tabela reservas e corrigindo models ([8a8aa5a](https://github.com/uniespacos/app/commit/8a8aa5aab36609af38a4bd46c80940be6426f30f))
* adicionando dashboard de cada tipo de usuario ([c8f2ae2](https://github.com/uniespacos/app/commit/c8f2ae26e34115ef5a7fa0fde510418085000d0f))
* Adicionando migrations e alterando o banco para postgres ([a3855da](https://github.com/uniespacos/app/commit/a3855daf45df9dae742174f2cf4c2887db62601b))
* adicionando Model, Controller, Factory e Seeder AgendaTurno ([ea663ed](https://github.com/uniespacos/app/commit/ea663ed59f1a26ecbe9497503aa98bb7a3a89556))
* adicionando Model, Controller, Factory e Seeder Espaco ([7515df7](https://github.com/uniespacos/app/commit/7515df78ced97161740cf6fd5db28d9f5bb80f4f))
* adicionando Model, Controller, Factory e Seeder Horario ([158982c](https://github.com/uniespacos/app/commit/158982c6192d75ae6386b023e765c0c196ce0d55))
* adicionando Model, Controller, Factory e Seeder Reserva ([78c6678](https://github.com/uniespacos/app/commit/78c66784ffa9a71d517b7ac57fdb0acf0855e509))
* adicionando novo layout consultar espaços ([8847f95](https://github.com/uniespacos/app/commit/8847f95f6c7f3cb327cc7d29d35a5c8227b42e41))
* adicionando políticas de acesso para usuários e postagens, e implementando navegação baseada em permissões ([5ce0f0b](https://github.com/uniespacos/app/commit/5ce0f0bdfc458a5606d40b1c68a3a1996e4415c4))
* adicionar arquivo de ambiente ao serviço web no compose.prod.yml ([f3468bb](https://github.com/uniespacos/app/commit/f3468bb47ad6305bab48471d526a2d0134b91dfb))
* adicionar arquivo Favoritos.tsx para gerenciamento de espaços favoritos ([3bff9f5](https://github.com/uniespacos/app/commit/3bff9f54c357a1485aa51acee49b77837d9ea9be))
* adicionar botão de voltar para o login e melhorar feedback de carregamento no formulário de registro ([b2006a7](https://github.com/uniespacos/app/commit/b2006a760f32cb3adae51233f0f3d0b948268278))
* adicionar configuração de ambiente e workflows para construção e publicação de imagens Docker ([0397b49](https://github.com/uniespacos/app/commit/0397b496d134d87823f59446dea395986117e167))
* adicionar configuração de ambiente para Docker Compose e criar arquivo stack.env ([5e0242f](https://github.com/uniespacos/app/commit/5e0242fa42fd72ccce183191df39472602850c99))
* adicionar configuração do Xdebug e melhorar o ambiente de desenvolvimento ([86c9b15](https://github.com/uniespacos/app/commit/86c9b152355d185eb526adac72df72de040807c2))
* adicionar configurações de segurança para cookies de sessão ([73fe20a](https://github.com/uniespacos/app/commit/73fe20a5d636c89af40a5f1b358ea79a83946e81))
* adicionar diretrizes de segurança para UniEspaços e melhorar responsividade do componente Agenda ([#121](https://github.com/uniespacos/app/issues/121)) ([70e4f43](https://github.com/uniespacos/app/commit/70e4f435454d3727391a80aed245ec4f95d4f980))
* adicionar documentação para a habilidade de especialista em DevOps do UniEspaços ([62117d1](https://github.com/uniespacos/app/commit/62117d10e2cda355fbf86f1e2d603c378e675ca0))
* adicionar funcionalidade de cancelamento ao cadastrar espaço ([0e71830](https://github.com/uniespacos/app/commit/0e718304a059dd87ba0d648f6d811035d8c21e06))
* adicionar geração de certificados SSL auto-assinados e ajustar healthcheck do PostgreSQL ([b124683](https://github.com/uniespacos/app/commit/b124683b2cd79972f591b8259c18c8242064d569))
* adicionar gerenciamento de permissões no sidebar ([a5ff957](https://github.com/uniespacos/app/commit/a5ff957088ae0cbbf73308716ec342ccd1c5f1f8))
* adicionar link para ajuda no menu do usuário e ajustar textos no formulário de login ([b1a40b7](https://github.com/uniespacos/app/commit/b1a40b746f8dff138909b7faf125e07d2fa8b535))
* adicionar modal para cadastro de nova instituição e validações no formulário de registro ([046dc4c](https://github.com/uniespacos/app/commit/046dc4cb67a570a1b9d64f675c3c210a9882748b))
* adicionar package-lock.json ao .gitignore ([11d54a2](https://github.com/uniespacos/app/commit/11d54a234813c55f4488f648c78e8a2f4badc4d0))
* adicionar rotas para favoritar e desfavoritar espaços ([5d9663a](https://github.com/uniespacos/app/commit/5d9663ac373d118bf770c8d883e16db0c5ce95c8))
* adicionar seção de licença ao README e incluir arquivo LICENSE ([3cbbc66](https://github.com/uniespacos/app/commit/3cbbc660023856ed44d2f37a487c2cdcc50d6d50))
* adicionar seleção de instituição, unidade e setor no formulário de registro ([55e8fce](https://github.com/uniespacos/app/commit/55e8fce92521d6742193b999dfff8ebfab710f16))
* adicionar variáveis WEB_PORT e WEB_PORT_SSL ao ambiente e atualizar compose.prod.yml para usá-las ([3023360](https://github.com/uniespacos/app/commit/30233601a52ec75ae58c27f4700ea2f0b29fcb23))
* adicionar verificação de prontidão do banco de dados Postgres no pipeline CI ([ffcc503](https://github.com/uniespacos/app/commit/ffcc5034166409199dca6f7b9fd724e457dd97d0))
* adicionar verificação de saúde ao worker de fila no Docker Compose ([dc96778](https://github.com/uniespacos/app/commit/dc967784c8174dfdd603c60c738e9b9498085f76))
* adicionar worker de fila ao Docker Compose e ajustar formatação do serviço adminer ([068a4c7](https://github.com/uniespacos/app/commit/068a4c74cca0376173ededb932fdf98a981d9fe9))
* adicionar workflow de validação de configuração de produção e ajustes no Docker Compose ([18d5588](https://github.com/uniespacos/app/commit/18d55888c24efdf34baaa35505a59d2ce146501e))
* alterando banco para melhor funcionamento de horario e fazendo reservas aparecerem ([a4810a2](https://github.com/uniespacos/app/commit/a4810a2ddc8b16ae13c8bc28ae06072e21449f4f))
* alterando migrations e adicionando propriedades na tabela espaço, e implementando formulario de cadastro de espaço ([c99113e](https://github.com/uniespacos/app/commit/c99113e64a1155257a50385f9b30314dd62f65bb))
* alterando migrations e seeders ([6eb1cc2](https://github.com/uniespacos/app/commit/6eb1cc250410f8e5c43fc28a138e5979f612bd90))
* alterando readme.md ([5ecc002](https://github.com/uniespacos/app/commit/5ecc002a40e9edf2ce9df3c9dbb1b4ed6f98f8a6))
* alterando readme.md ([3641c27](https://github.com/uniespacos/app/commit/3641c27d656fabdf1b61b5c14cc8bdfd13da1d5c))
* alterando readme.md ([0605603](https://github.com/uniespacos/app/commit/060560325eb0389ee388385f2176a430cee1b609))
* alterando readme.md ([6623e01](https://github.com/uniespacos/app/commit/6623e012c60c9c336023e3a757ff9e79ca8072fb))
* alterando readme.md ([2c23936](https://github.com/uniespacos/app/commit/2c23936b8b9e0d88e2b0cae09a193e5d098cdb98))
* alterando readme.md ([0092eba](https://github.com/uniespacos/app/commit/0092ebaf0b770e128e0b6262d175927edf338483))
* alterando relação tabela espaço, implementando agenda ([296468f](https://github.com/uniespacos/app/commit/296468fb9d261629f2c8cc4a90eceb10be6d4f35))
* aprimorar ambiente de desenvolvimento com Docker e scripts de inicialização ([29d1d6a](https://github.com/uniespacos/app/commit/29d1d6a371c66e612dad5191dd947b6b084b1d42))
* aprimorar geração e verificação de certificados SSL no workflow de produção ([a00882a](https://github.com/uniespacos/app/commit/a00882a0fd60cf968b189e5fe011a706170b86ec))
* aprimorar verificação e geração de certificados SSL no workflow de produção ([3dd4233](https://github.com/uniespacos/app/commit/3dd42333852d0fd3229b323af1e1054e266a17d2))
* atualizando login e registro ([8de3c49](https://github.com/uniespacos/app/commit/8de3c49c7294126c5cde625d6ac5844358d7105a))
* atualizando nome de arquivos para PascalCase ([2984ee2](https://github.com/uniespacos/app/commit/2984ee28f63064f002064b87803f84f9762ed284))
* atualizar a sidebar e as páginas de espaços com melhorias na interface e funcionalidade ([87478fd](https://github.com/uniespacos/app/commit/87478fd723a444dce41dfd567bc3677866ad4c7a))
* atualizar botão de cadastro de espaço para usar componente estilizado ([f55c444](https://github.com/uniespacos/app/commit/f55c4445f8e8df67e712aed67d3f98cf6e847f4b))
* atualizar caminhos do Dockerfile para usar variável PORTAINER_PATH ([c94d311](https://github.com/uniespacos/app/commit/c94d311b752605c7449fc7cfe086f4ccbc2d9f23))
* atualizar comentários e traduções no EspacoController ([9e46bd6](https://github.com/uniespacos/app/commit/9e46bd6711e33c782b6d6110f5aa42cca9f2bcf1))
* atualizar geração de certificados SSL e ajustar healthcheck do PostgreSQL ([a875be4](https://github.com/uniespacos/app/commit/a875be432ab11856327b31dc454da8058f389110))
* atualizar ícone e título do menu para gerenciamento de usuários ([3dc3591](https://github.com/uniespacos/app/commit/3dc3591fe47e19ec2acf088423dd33630bca244e))
* atualizar textos para português e melhorar a nomenclatura no painel ([1d1865b](https://github.com/uniespacos/app/commit/1d1865b4246c98e662e41677153619b550ef5b3c))
* atualizar versões das dependências date-fns, react e react-dom ([b8254f0](https://github.com/uniespacos/app/commit/b8254f050a53f72b4c27fd3a7d13f88925cfba34))
* **auth:** adiciona imagem de ilustração e reformula formulário de registro com novos campos ([38f4fb9](https://github.com/uniespacos/app/commit/38f4fb93dca2f9bada8b448074602430b9c0f297))
* **auth:** implementa layout responsivo da página de login com integração de imagens e estilo moderno. ([5cee8dd](https://github.com/uniespacos/app/commit/5cee8dd19ecb1fbd22c15a016c026cc188d30471))
* buscando informações das reservas por horario ([5f90ac6](https://github.com/uniespacos/app/commit/5f90ac6d65481353e56a3eb6714142d00aba5a7d))
* **ci:** adicionar backup de banco de dados e configuração de Nginx … ([#61](https://github.com/uniespacos/app/issues/61)) ([88000d2](https://github.com/uniespacos/app/commit/88000d2c16aafecb4daaddd5cd1a427b7b6263d4))
* **ci:** adicionar backup de banco de dados e configuração de Nginx para produção ([5b55494](https://github.com/uniespacos/app/commit/5b554944c6a9e169fe2c2331f4e2f40aab24838a))
* **ci:** adicionar instalação de dependências do Node e execução de testes frontend no workflow CI/CD ([3992f64](https://github.com/uniespacos/app/commit/3992f64c2cbc623e34928506ef709f36bbe6b960))
* **ci:** atualizar configuração do SSH para usar chave Ed25519 e adicionar verbosidade ao comando SSH ([d0806db](https://github.com/uniespacos/app/commit/d0806db730c17f428d5da9795fa8c062bf78bd99))
* **ci:** Consolidate and improve CI/CD pipeline ([d3d0164](https://github.com/uniespacos/app/commit/d3d0164577d02c034cbe24ad9e71c603e672b490))
* colocando campos de selecionar o setor do usuario no registro ([0e0f833](https://github.com/uniespacos/app/commit/0e0f83363675806c235000993654c87b07aef322))
* configurando notificações na aplicação, finalizando alterar espaço ([d3fd90c](https://github.com/uniespacos/app/commit/d3fd90ca3072ad08cf33d363274b51fe3a2f3674))
* correção readme, alterando banco, criando crud Andar, criando form cadastro espaço ([5ee6b46](https://github.com/uniespacos/app/commit/5ee6b4609264ebef6d048d73c6813f292bebf34a))
* correções ([03cae98](https://github.com/uniespacos/app/commit/03cae98faad5ab837a1ead2758cb347dfefc6487))
* correções ([f57e1a2](https://github.com/uniespacos/app/commit/f57e1a2e7d3d5e79959913a57e144f8ecf0adc0d))
* correções em components, implementando logica de editar reserva ([7adab13](https://github.com/uniespacos/app/commit/7adab133bdca4ae3c7e1dc74ba4a0f6894395260))
* correções no request espaço ([3591ef5](https://github.com/uniespacos/app/commit/3591ef595aecb7a85899f1a9c00bdd8ce3bfdf58))
* corrigindo bug de notificação ([823ceeb](https://github.com/uniespacos/app/commit/823ceeb9e3e34b806c2131d7eaf3095d1bdb1ac4))
* corrigindo bugs ([f186b70](https://github.com/uniespacos/app/commit/f186b7086f24e156b7c1b178757805838350570a))
* corrigindo bugs agenda e reservas ([2571820](https://github.com/uniespacos/app/commit/257182088357a06b3b46a0ca7c8c0e99f8cbe887))
* corrigindo bugs e implementação de controllers ([a29e95c](https://github.com/uniespacos/app/commit/a29e95c394c440dabc35ccd49dc8f8b839785953))
* corrigindo bugs e refatorando componentes ([a4c936d](https://github.com/uniespacos/app/commit/a4c936dbf177a9af4f8773cdd24cc44a2f2777f1))
* corrigindo bugs no fluxo de avaliar reserva ([1cc90fb](https://github.com/uniespacos/app/commit/1cc90fbd05313a8271aee2915d1851c84052faa4))
* corrigindo cadastro de modulo ([cef9471](https://github.com/uniespacos/app/commit/cef9471fb585d604785e23209920146f50a25005))
* corrigindo consultar espaços e reimportando o visualizar espaco ([6e03eed](https://github.com/uniespacos/app/commit/6e03eed122d6a55f87486c55df12577ca200c099))
* corrigindo dashboard e outras partes ([669463d](https://github.com/uniespacos/app/commit/669463d3e7b52cda10a14f0ded947815381925b9))
* corrigindo detalhes agenda ([669ec0c](https://github.com/uniespacos/app/commit/669ec0c26d1b3787c0a77ee286941a53e5cad92e))
* corrigindo espaçamento login ([faa378b](https://github.com/uniespacos/app/commit/faa378bf91acb43a5e2fc1f657cc3d6fd6fec36a))
* corrigindo espaçamento login ([0748aae](https://github.com/uniespacos/app/commit/0748aaef9599e913dd7e963b6459ed820a87963f))
* corrigindo fluxo de cadastro de espaço, add imagens no cadastro e persistindo banco, add agenda ao visualizar espaço ([d10d2fd](https://github.com/uniespacos/app/commit/d10d2fdddd889e9884a2da936667b07892ed2f9c))
* corrigindo form cadastro modulo ([509856f](https://github.com/uniespacos/app/commit/509856f691468d29837c12877a684031b6cf1a56))
* corrigindo função de excluir em cada recurso ([0c46c55](https://github.com/uniespacos/app/commit/0c46c559a42a97b15950606af8a48ae0c1169189))
* corrigindo justificativa ([b61a6d0](https://github.com/uniespacos/app/commit/b61a6d02844383d39938348438f731121af0f9d4))
* corrigindo listagem de reservas da tela ([7c03b37](https://github.com/uniespacos/app/commit/7c03b37222c9bec5ce184a4e1f3bd1218eca890f))
* corrigindo nome de diretorios e adicionando função index do controller do gestor ([0b11991](https://github.com/uniespacos/app/commit/0b11991eb22bf68d0320712ed828941f59177e22))
* corrigindo refatoração e consultas de reserva ([5937179](https://github.com/uniespacos/app/commit/59371791431e491fa62e6ad0980e195374bb73cf))
* corrigindo sidemenu ([919a459](https://github.com/uniespacos/app/commit/919a459b373463ddbadf8968bb3305abf8267c2b))
* corrigindo tabelas do banco ([d42efda](https://github.com/uniespacos/app/commit/d42efdae5b23b388f8edc8ac006b9fe6c4a0361e))
* corrigindo visualizar agenda ([c4d9b03](https://github.com/uniespacos/app/commit/c4d9b03765d96b33614a3794bd7cd4b42f0bd5f0))
* criando indices e jobs para melhor performace de manipulação dos eventos em torno de uma reserva ([9aef03c](https://github.com/uniespacos/app/commit/9aef03c08d1a0aa3ab9129df465d5af4afa284d1))
* criando middleware para validar form reservas, criando reserva, tela de visualizar reservas ([034bb7c](https://github.com/uniespacos/app/commit/034bb7cffb3726308089713a77679f1c95a7184e))
* criando tela de avaliar reserva e impl funcoes controller ([0a07658](https://github.com/uniespacos/app/commit/0a07658d5f0226a2e35283866f727f51fa36f21f))
* criar componente UserController para gerenciamento de usuários com formulário de edição e listagem ([f10abf2](https://github.com/uniespacos/app/commit/f10abf2823ec6caa801d5a93a0696aa1b99f8962))
* crud modulos, e add notificação em caso de exclusão ([e32da82](https://github.com/uniespacos/app/commit/e32da82899769bb5d98fd43e3ded402a99b8915d))
* crud modulos, e add notificação em caso de exclusão ([cfd77d6](https://github.com/uniespacos/app/commit/cfd77d6fe7cb7bb87c6ecb73aea884ff23642cc4))
* crud unidade e implementando novo componente de multiselect ([770fbca](https://github.com/uniespacos/app/commit/770fbcafe36ea3552edb8eec20333b6a802c1dd6))
* **deps:** adicionar ts-node como dependência de desenvolvimento ([3998f8c](https://github.com/uniespacos/app/commit/3998f8c2e60dbbbdf5c43b12bf358b1b4222b94b))
* **docs:** add project roadmap and update documentation skills ([e5c1be5](https://github.com/uniespacos/app/commit/e5c1be55fd54d55a4cb0a6e5bcb58cea732fd7a2))
* estilizar exibição de permissões e ajustar valor do status no formulário ([91301b4](https://github.com/uniespacos/app/commit/91301b4365b40c41b63ec341420498864b227676))
* estruturando horarios para receber em blocos ([4416c49](https://github.com/uniespacos/app/commit/4416c49f27b52e22a9ba92451fb7fec6fb1dd168))
* estruturando rotas para incrementar polices ([40286e9](https://github.com/uniespacos/app/commit/40286e933e047ec722b52122dfc04136f54dfafc))
* finalização cadastro andar ([fe28e1d](https://github.com/uniespacos/app/commit/fe28e1d19e44ab8ea0444d8a7b8de404e6c588f4))
* finalizando atualizar espaço e iniciando crud de instituicoes ([cb8da1f](https://github.com/uniespacos/app/commit/cb8da1fbccdf101f02b08a0a8f7b48f2882e96eb))
* impl correções em calendario ([e2b7157](https://github.com/uniespacos/app/commit/e2b71574299021eaea59720334c1e64fd762be97))
* impl crud de setores ([86988b2](https://github.com/uniespacos/app/commit/86988b2116c7497bb6443808c389b6d1fe7ba97d))
* impl editar reserva, filtro reserva, ver detalhes, excluir expaco, correção botão cancelar ([a9a32eb](https://github.com/uniespacos/app/commit/a9a32ebe444ab089484554a0d7bdd4fa6c92c78b))
* impl filtro de busca de permissoes ([2986fbc](https://github.com/uniespacos/app/commit/2986fbcdd2c9d94541018ddb88dbb1a294e7dc8c))
* impl gestão de usuario  e atribuilçai de cargo de gestor ([c4c2a9d](https://github.com/uniespacos/app/commit/c4c2a9da709500b23e6ecc43fdaadf1a4a3940b1))
* impl gestao geral ([5a9b2fa](https://github.com/uniespacos/app/commit/5a9b2fa38a7058bcb879e097ba46687690bd627e))
* impl logica da notificação ([1a249c2](https://github.com/uniespacos/app/commit/1a249c22525130a3f5cb07ca14701826f99668c1))
* impl logica de avaliar e corrigindo bugs ([aa0fd0e](https://github.com/uniespacos/app/commit/aa0fd0ec690c77f7aebae27719a32572208e0612))
* impl logica de buscar reservas do gestor ([50b82c4](https://github.com/uniespacos/app/commit/50b82c44aa78c6fedc5eddbfa5c9ffacb0c81dd5))
* impl melhorias na interface e na visão de detalhes da reserva ([edece1e](https://github.com/uniespacos/app/commit/edece1ecc25be942cf67926b4db514322a11f09a))
* impl nova logica de avaliação e visualização reserva ([0769b86](https://github.com/uniespacos/app/commit/0769b867bd9cf042580a698ccb292877df3a49e2))
* impl nova logica de reserva com granularidade ([b32d4b7](https://github.com/uniespacos/app/commit/b32d4b78e3c49490a2ec41969b40e68966f36ea3))
* impl novo dashboard ([0e33f4b](https://github.com/uniespacos/app/commit/0e33f4b5b828cb048bd88c25a9c9e1a16c56889c))
* impl novos dashboards e corrigindo avaliação ([fe6aae5](https://github.com/uniespacos/app/commit/fe6aae5601d27a6070fbcd371347a931effc63ce))
* impl paginacao, corrigindo index e melhorando funções dos controllers ([ba726c5](https://github.com/uniespacos/app/commit/ba726c593a497e1b78d817bbae55d641cebe4fe6))
* impl situacao inativa, polices, recorrencia ao model, correções nas pages ver reservas e ver agenda atualização de tipos no react ([bca23a6](https://github.com/uniespacos/app/commit/bca23a67377a801a1979afdaaf2fecf42b3a31d1))
* impl tela de gerir reservas, fragmentando telas para melhor organização, corrigindo controllers ([442b8af](https://github.com/uniespacos/app/commit/442b8af7c1d64296a30e2779dc792c4ff368e480))
* impl validação de conflitos ao avaliar reserva ([12f8de4](https://github.com/uniespacos/app/commit/12f8de455c63cd820e94f65b162404261ebd216f))
* implementando agenda ao cadastro do espaço ([f9647ae](https://github.com/uniespacos/app/commit/f9647ae5c9af4da24cf6d8636a046db721d3085e))
* implementando funções index e show EspacoController, e alterações temporárias ([acb55db](https://github.com/uniespacos/app/commit/acb55db33f34efac80604f8dcc0275fcc9aa2ae7))
* implementando funções store e update EspacoController, e fazendo react ([d232b18](https://github.com/uniespacos/app/commit/d232b18e677434ac496edf18644de664b23abc7c))
* implementando logica de edição de reserva ([43b5a71](https://github.com/uniespacos/app/commit/43b5a7119daea9591a9017297ea475d19c44b72c))
* implementar CRUD completo para usuários com validações e gerenciamento de status e funções ([b7b3c4b](https://github.com/uniespacos/app/commit/b7b3c4b681bb72301a8e60ebb251b7966aa98eff))
* implementar pipeline CI/CD completo com linting, testes e deploy ([d1d4618](https://github.com/uniespacos/app/commit/d1d4618bc7508561f06c8bf0a8cd30a0069c7bea))
* implementar pipeline CI/CD completo com verificação de qualidade, testes e deploy em produção ([9ff7546](https://github.com/uniespacos/app/commit/9ff754693758b9285769c9818f3e6bf56e179d61))
* Introduce PHP Laravel skill with extensive capabilities ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Introduce PHP Laravel skill with extensive capabilities ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* melhorando estrutura e resolvendo bugs de implementação ([ac8185b](https://github.com/uniespacos/app/commit/ac8185b9d44957d675d860a867f115fe0e25c33a))
* melhorando gerenciamento de espacos ([d36ee4f](https://github.com/uniespacos/app/commit/d36ee4fe73921b40fb85de76bfd8f4f4db5418de))
* melhorando visualizar modulos e formulario de cadastro e edição ([f1cc402](https://github.com/uniespacos/app/commit/f1cc4023a24c73b7ffadbdc18b9b3cd81ffed7f8))
* melhorar formatação de número de telefone e ajustes no registro de nova instituição ([9b4f36a](https://github.com/uniespacos/app/commit/9b4f36afd22b051f22825123aa935d97030323a7))
* melhorar o formulário de cadastro de espaço com validações e placeholders ([fc5959e](https://github.com/uniespacos/app/commit/fc5959ee092f37389b543dc804582fe4183b0310))
* **nginx:** atualizar configuração do Nginx para redirecionamento HTTP e melhorar segurança ([fd53533](https://github.com/uniespacos/app/commit/fd535330c71c82cabcac187dfed5d3a730ddecb7))
* **nginx:** atualizar configuração do Nginx para suporte a SSL e redirecionamento HTTP para HTTPS ([502657b](https://github.com/uniespacos/app/commit/502657bb91a6affd351da99ed214d584e7ec6e36))
* organizar rotas com comentários e seções para melhor legibilidade ([42d57e2](https://github.com/uniespacos/app/commit/42d57e205c3dce34eec007b1cdf52ebe2b2f715d))
* refatorar UserController para incluir novos componentes de UI e melhorar a gestão de usuários ([a48200d](https://github.com/uniespacos/app/commit/a48200dc0454926b087e68f0b76fbf36598d12ae))
* remover botão de login com Google da página de login ([30958e5](https://github.com/uniespacos/app/commit/30958e5a86f8f135daff79759cc0d25d691ed96b))
* remover componente VisualizarEspaço e suas dependências ([9e22f5c](https://github.com/uniespacos/app/commit/9e22f5cf8c0919a05f0e47ac6509a9fe85a15820))
* remover itens de menu comentados e organizar importações no AppSidebar ([09d0afa](https://github.com/uniespacos/app/commit/09d0afac7c295b7ca9181c41857a844dc466cf0b))
* remover itens de menu comentados no AppSidebar ([dac5262](https://github.com/uniespacos/app/commit/dac526274b54891d296ff30faefbf389efab4077))
* remover link de ajuda do menu do usuário e ajustar estilos no formulário de login ([8b97112](https://github.com/uniespacos/app/commit/8b97112ee24d84bf02e7f7549221b9e1257bacff))
* remover suporte a temas escuros e sistema, forçar tema claro ([e60de01](https://github.com/uniespacos/app/commit/e60de01e20443b52b305433d545e052d84d02b64))
* reorganizar importações na página de registro ([30958e5](https://github.com/uniespacos/app/commit/30958e5a86f8f135daff79759cc0d25d691ed96b))
* **seeders:** adiciona seeder para instituições e unidades com dados iniciais ([def0e61](https://github.com/uniespacos/app/commit/def0e613e51afece664f93e5c85d9065c2e18327))
* **sidebar:** add unit tests for sidebar and fix cookie handling in tests ([5709191](https://github.com/uniespacos/app/commit/570919116a30fe42b01a893f2a6a77a9e5b6c902))
* **ssl:** adicionar suporte a variáveis de ambiente para caminhos de certificados SSL ([fc4e934](https://github.com/uniespacos/app/commit/fc4e9343aaef30b3b710a7c2c4455d858286b300))
* traduzir texto "Forgot Password?" para "Esqueceu a senha?" no formulário de login ([1cf9e28](https://github.com/uniespacos/app/commit/1cf9e282db91d7fc25d9a5bac9d8a1684b815ffa))
* traduzir texto do formulário de recuperação de senha para português ([d526353](https://github.com/uniespacos/app/commit/d5263539d0d41098928ea973041c6902229500ce))
* traduzir textos de configurações e páginas para português ([eb6dc6d](https://github.com/uniespacos/app/commit/eb6dc6d2c6bbec28dc7d56c10d7e289eeb69ad71))
* traduzir textos de configurações e perfil para português ([0c63fa1](https://github.com/uniespacos/app/commit/0c63fa134104d0e59f77182eafe68a1cca309b5e))
* traduzir textos de configurações e verificação de e-mail para português ([c556584](https://github.com/uniespacos/app/commit/c5565845962e679b56a0e1a7133002057c9c439c))


### Bug Fixes

* adicionando postgres ao CI github ([9d5dc45](https://github.com/uniespacos/app/commit/9d5dc450c79b71c7d3029db56097a4ac3182d043))
* adicionar suporte a pull requests nos workflows de CI/CD ([2bec595](https://github.com/uniespacos/app/commit/2bec5957ef45e813c674cceb714d087bd0c97657))
* ajustar comandos do Docker Compose para não reconstruir imagens desnecessariamente ([2e57474](https://github.com/uniespacos/app/commit/2e57474d2de0ef6099ffcac7bc53660c118f5e4a))
* ajustar formatação e espaçamento em workflows do GitHub ([5f34f9f](https://github.com/uniespacos/app/commit/5f34f9f468d01ec1e69f10f8b1468c9a5a5a98a6))
* ajustar validação e formatação do telefone no registro de usuário ([#116](https://github.com/uniespacos/app/issues/116)) ([f2c1f42](https://github.com/uniespacos/app/commit/f2c1f42b18858c8f64452f25124fc905e1dfc3a6))
* ajustar variáveis de ambiente no stack.env para correspondência com .env ([31e67ee](https://github.com/uniespacos/app/commit/31e67eef0b433e0bd80407bc64e3c53d52965686))
* alterando rotas botão ([f56f055](https://github.com/uniespacos/app/commit/f56f05587420cf9611cbdd2dab52759c847e76d8))
* alterando storage link para dentro do dockerfile php-fpm ([7586f11](https://github.com/uniespacos/app/commit/7586f118ca42af27c35f341b67681331e9a9bbf8))
* atualizar a versão do PHP para 8.4 e otimizar a cópia de arquivos no Dockerfile ([2558ff6](https://github.com/uniespacos/app/commit/2558ff6eb8496fdb232c867d64da2a65247dfb37))
* atualizar arquivos de ambiente para stack.env em serviços no Docker Compose ([5e5971a](https://github.com/uniespacos/app/commit/5e5971aac874c95921dca609089af9457dd7e99c))
* atualizar chave estrangeira de fk_unidade_instituicao para unidade_id no seeder de setores ([f4d5037](https://github.com/uniespacos/app/commit/f4d5037cd1c458f79390b87dd1cd2ab61839557b))
* atualizar configuração de envio de e-mails para SMTP ([3a7dee2](https://github.com/uniespacos/app/commit/3a7dee2cbf43176e09c3dc05cd702d77ded6dc81))
* atualizar textos e rotas para a funcionalidade de redefinição de… ([#161](https://github.com/uniespacos/app/issues/161)) ([704eb6a](https://github.com/uniespacos/app/commit/704eb6a25e2986c245de52dae1baa9bf9fea899e))
* browser tab title not updating correctly ([#110](https://github.com/uniespacos/app/issues/110)) ([#115](https://github.com/uniespacos/app/issues/115)) ([7fddcca](https://github.com/uniespacos/app/commit/7fddcca880bc302aef8483eaa56f7c585c687acc))
* **ci:** adicionar condição para execução do job de build e push apenas em eventos de push ([f54c889](https://github.com/uniespacos/app/commit/f54c889278c6ce5057e5e4b15f7d4bc5dde784dd))
* **ci:** Adicionar etapa para corrigir permissões e ajustar variáveis de ambiente no docker-compose ([f3a0f2e](https://github.com/uniespacos/app/commit/f3a0f2e05675d8e7728b3b185f20c9e5cead038f))
* **ci:** adicionar instalação e configuração do cloudflared para proxy SSH no deploy ([3aa5e6b](https://github.com/uniespacos/app/commit/3aa5e6b54d25f02da24f02b5b0d9883f3d87ee50))
* **ci:** ajustar configuração do SSH para usar variáveis de ambiente com cloudflared ([504ce27](https://github.com/uniespacos/app/commit/504ce277d9e0e99b2dd9783a6a1c321d8de8831d))
* **ci:** Ajustar permissões de usuário para instalação de dependências PHP no workflow ([dd174bf](https://github.com/uniespacos/app/commit/dd174bfda7f3e6050df8043cd821735354a76e68))
* **ci:** atualizar chave APP_KEY e ajustar estrutura do diretório de build no workflow CI/CD ([53ed3d5](https://github.com/uniespacos/app/commit/53ed3d571b22440ad578ace147311548ece2ab8b))
* **ci:** Atualizar comando de correção de permissões para incluir diretório vendor ([eb73265](https://github.com/uniespacos/app/commit/eb7326564c9f6b9eda06140bd6e868408b91927a))
* **ci:** corrigir comando de execução de testes para usar bash e configurar NVM ([a447d98](https://github.com/uniespacos/app/commit/a447d98bffd268b536ecd665c1f1c4ed4e56b6a1))
* **ci:** criar e definir permissões para diretórios graváveis no workflow de testes ([f459272](https://github.com/uniespacos/app/commit/f459272042d254ef76710caa3bfe68898053c167))
* **ci:** Ensure workspace is ready before composer install and correct ci.yml structure ([d93e20f](https://github.com/uniespacos/app/commit/d93e20f5e27417241e69697956978ed71ddba9dc))
* **ci:** expor UID e GID no workflow de testes para garantir permissões corretas ([859324a](https://github.com/uniespacos/app/commit/859324a3f72601d523fbe723d7e1ce4870954c26))
* **ci:** Improve workspace readiness check with timeout and health status verification ([0bc1223](https://github.com/uniespacos/app/commit/0bc12234ea2f5daed6e14b4e3fa844ee04f4e5db))
* **ci:** mover variáveis de ambiente para a seção correta no job de deploy para staging ([c170ff8](https://github.com/uniespacos/app/commit/c170ff83e5fb296711c88a11878a1c8e0bd9eaaa))
* **ci:** refatorar etapas de configuração e teste no workflow CI/CD para melhorar a legibilidade e a manutenção ([9a5cf91](https://github.com/uniespacos/app/commit/9a5cf917b670023b28ff17cf67aaeeb2a7f98229))
* **ci:** remover espaços em branco desnecessários e ajustar formatação no workflow CI/CD ([59baffc](https://github.com/uniespacos/app/commit/59baffc7ad44df98212ab4311bbc650d7241b95b))
* **ci:** remover etapas de formatação e depuração do container, mantendo a correção de permissões ([69117ac](https://github.com/uniespacos/app/commit/69117ac337fc2138c5662314a3d34753bbd8396a))
* **ci:** Reorganizar etapa de correção de permissões para garantir execução correta no workflow ([921c379](https://github.com/uniespacos/app/commit/921c37929b3939b451cd1e78024bf24e61b8ac6d))
* **ci:** Restructure CI/CD for production with Caddy configuration and deploy scripts ([#215](https://github.com/uniespacos/app/issues/215)) ([d1e44c7](https://github.com/uniespacos/app/commit/d1e44c71dc1c74b6eb48d3eb0e1b1a63e9775f83))
* **ci:** Separate build and startup steps for services and add debug logs ([8ee21c7](https://github.com/uniespacos/app/commit/8ee21c7b420b1b2647adba72fa05b96625500957))
* **ci:** Set permissions for workspace directory in CI workflow ([e3ad8fd](https://github.com/uniespacos/app/commit/e3ad8fddd4a3ef8356ab187b8447bc7a8fba918a))
* **ci:** Set write permissions for Laravel directories in CI workflow ([5d3e34f](https://github.com/uniespacos/app/commit/5d3e34fcb5df7f8581027f76228e25aa17f37983))
* correção bug avaliarreserva recorrente ([6a20687](https://github.com/uniespacos/app/commit/6a206876e8cd68f16d3a42b04392d12009b364ff))
* correção de logo do uniespacos ([08ddf43](https://github.com/uniespacos/app/commit/08ddf43e68cdb5caf28c426a3101736b82d58f6c))
* Correção default enum  migration ([cb5e86e](https://github.com/uniespacos/app/commit/cb5e86e59e91fe7404235c23414ff3b6f3e56d7c))
* correção em regra de negocio de users, agenda, horarios, reservas ([d2cd5c9](https://github.com/uniespacos/app/commit/d2cd5c90482c76361784443531a7bad680d02212))
* correção no slot header com o horario ([b3fc0ad](https://github.com/uniespacos/app/commit/b3fc0ad4d3f6f30025009c141a47bfc613dfe0f8))
* correção nome da pagina visualizar e correção da rota no EspacoController ([71ae5ca](https://github.com/uniespacos/app/commit/71ae5cac39eea2d97d36e2420c21c9543526f5e0))
* correção nome de modulo EspacoCard ([bd5f589](https://github.com/uniespacos/app/commit/bd5f589383a25181cf5a7224ccdcae07fdfb9bbc))
* Correção referencia migration ([dcf29a1](https://github.com/uniespacos/app/commit/dcf29a1452aa779822b9fed52ee508aabd8da96e))
* correção slotcell ([8285851](https://github.com/uniespacos/app/commit/82858513b1bb3cf5d7f4aa91f3df79a540b254ce))
* corrigindo bug card espaços ([edeac05](https://github.com/uniespacos/app/commit/edeac05d8956e36a0bbba8df1ccd7fa61dd4e4fa))
* corrigindo bug de texto validation ([f2b0a21](https://github.com/uniespacos/app/commit/f2b0a21b66f1d78c9ba05287b2d06e8a6ecba13d))
* corrigindo bugs de interface e notificações ([eb4e2b7](https://github.com/uniespacos/app/commit/eb4e2b7dc6d8f8c32934d4f21eee0dc9462b2dc5))
* corrigindo erro ao atualizar espaço ([7208b5f](https://github.com/uniespacos/app/commit/7208b5f6d5d015f9449a24280cf334f97141e37d))
* corrigindo forma de listar agendas com base se tem usuario gestor ([5ba858e](https://github.com/uniespacos/app/commit/5ba858ef50a4a211bed6afea0a5312a1cc03fce4))
* corrigindo forma de listar agendas com base se tem usuario gestor ([29eea8d](https://github.com/uniespacos/app/commit/29eea8d7b279f5421017da3e7ac86b5843afc97a))
* corrigindo itens da lista ([e6a6c73](https://github.com/uniespacos/app/commit/e6a6c732dd9d2c093d5d516db57c1509252cb5c7))
* corrigindo layout ([fd2a167](https://github.com/uniespacos/app/commit/fd2a167ce4e5c4e55fb1510790511c7f09c41a21))
* corrigindo logica de filtro de busca de espaços ([0749f8f](https://github.com/uniespacos/app/commit/0749f8f836b35ce74a60be97faa29f77ce22a159))
* corrigindo modelo de banco e consulta espaços ([74b4a73](https://github.com/uniespacos/app/commit/74b4a737bd7330dcdf512e9243d34f64f124d493))
* corrigindo nomes tabelas e criando models factorys e seeders Set… ([8f9e9cf](https://github.com/uniespacos/app/commit/8f9e9cf1dd1a16a333425b414aca171c84a183a2))
* corrigindo nomes tabelas e criando models factorys e seeders Setors e Users ([fab1521](https://github.com/uniespacos/app/commit/fab1521773f421ee7735145189c2fd085aa14493))
* corrigindo ordem de listar agendas ([c6cf433](https://github.com/uniespacos/app/commit/c6cf433594d4944475a52a379839dc53d2616fb1))
* corrigindo ordem de listar agendas ([3dc0375](https://github.com/uniespacos/app/commit/3dc037520158ab46ae610cdf8a3c32f3bfaba388))
* corrigindo redirecionamento de rota show reserva ([510d94c](https://github.com/uniespacos/app/commit/510d94c357d2a3d2719656daf588d277f7e5834d))
* corrigindo tipo de descrição em tabela espaços ([faeaf7e](https://github.com/uniespacos/app/commit/faeaf7e315072b10de7d1fc658f0df720c91e2fe))
* corrigir a formatação do bloco de código no README.md ([fb45fdf](https://github.com/uniespacos/app/commit/fb45fdfa67adcdce6842c3d3e20798e36b19e338))
* corrigir branches em workflows para usar 'development' ao invés de 'develop' e remover push desnecessário no deploy ([c004b76](https://github.com/uniespacos/app/commit/c004b76a5f149ed25b93493a226706e35fbf4e3d))
* corrigir caminhos do Dockerfile para caminhos relativos no compose.prod.yml ([8bbc815](https://github.com/uniespacos/app/commit/8bbc8157f224244144709db7fd96b0a99493e03e))
* corrigir configuração do workflow de validação de produção e ajustar variáveis de ambiente ([2a1d55d](https://github.com/uniespacos/app/commit/2a1d55d763153910f8161f94c30824f3d932d97c))
* corrigir cópia do arquivo .env para o ambiente de CI ([260a98e](https://github.com/uniespacos/app/commit/260a98e7386f7d7824dee52a22ef63b46795dec8))
* corrigir criação do arquivo .env para o ambiente de CI e ajustar variáveis críticas ([9b34863](https://github.com/uniespacos/app/commit/9b34863483f13058fa74dbf6b536ef8a0fc317ef))
* corrigir variáveis de autenticação no template de implantação do Portainer ([2cacbb5](https://github.com/uniespacos/app/commit/2cacbb531476eb78840624872a43128a2d2d484d))
* ensure staging deployment uses development image tag ([#65](https://github.com/uniespacos/app/issues/65)) ([71827f5](https://github.com/uniespacos/app/commit/71827f540a3194c013d82c48a6210452f813dc74))
* erro listar reservas ([20376f0](https://github.com/uniespacos/app/commit/20376f034143ecbb9bb91111f306f089f0fe70a3))
* espacos favoritos, redirecionando para agenda de espaco ([c444d5a](https://github.com/uniespacos/app/commit/c444d5a9ee3830d9b44b6cd070c055a6b2964b15))
* espacos que gerencio ([860fb24](https://github.com/uniespacos/app/commit/860fb240a4363362b5474e1a3dbfe3c13cf5963c))
* Import useCallback hook ([#114](https://github.com/uniespacos/app/issues/114)) ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* otimizar a geração de arquivos .env e stack.env no workflow de validação de produção ([da2aa3e](https://github.com/uniespacos/app/commit/da2aa3ea1059ef5da56dfcd6e4d340eec538d5f1))
* remove console.log ([ad7f504](https://github.com/uniespacos/app/commit/ad7f504731c9b15402c7f751b6826860c337b7a0))
* removendo console.log de produção ([633bc1d](https://github.com/uniespacos/app/commit/633bc1d8d797d94785a277a7a0793a5543756dde))
* removendo console.log de produção ([ac71105](https://github.com/uniespacos/app/commit/ac71105039085f5f4f389f5c82a2af8f857ddb12))
* removendo reservas inativas do dashboard ([03ed7e7](https://github.com/uniespacos/app/commit/03ed7e768c2cdd74f514598e0d311c35cbd25df6))
* removendo reservas inativas do minhas reservas ([e8fe93e](https://github.com/uniespacos/app/commit/e8fe93efbcf19a074ac0b2bd7828abf0408c2b5a))
* remover a propriedade "peer" de várias dependências no package-lock.json ([6ff4527](https://github.com/uniespacos/app/commit/6ff452739c8f831d05600421b7a55216e7863aaa))
* remover tipo não utilizado "@types/testing-library__jest-dom" do tsconfig.json ([4818d26](https://github.com/uniespacos/app/commit/4818d26e17013ea89775443650b24260bfa1f142))
* remover variáveis de porta do serviço web no compose.prod.yml ([8cb4988](https://github.com/uniespacos/app/commit/8cb4988c1161443bb43d30823581cea154536752))
* removing dump and die ([d83a674](https://github.com/uniespacos/app/commit/d83a674b34007c7a9c51b45553d8f4ad9f3d1c3e))
* removing dump and die ([434208d](https://github.com/uniespacos/app/commit/434208d1b3aa71eb9c2ae73d62072b42ac573140))
* **reservations:** Resolve date selection and recurrence bugs ([#113](https://github.com/uniespacos/app/issues/113)) ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Resolve test suite errors ([bcfb586](https://github.com/uniespacos/app/commit/bcfb58635c2afe45367c9c069439da629b973137))
* set default locale to pt-BR for Calendar component ([#97](https://github.com/uniespacos/app/issues/97)) ([73f5db5](https://github.com/uniespacos/app/commit/73f5db523c854dd39d06f212dc0230c4685b00fa))
* Setup PostgreSQL service for CI tests and add missing ReservaMiddleware ([c903196](https://github.com/uniespacos/app/commit/c9031968c8e9598f99c2e2e68cd55c14bbfe2dc1))
* **sidebar:** persist state using cookies ([2b80efe](https://github.com/uniespacos/app/commit/2b80efe5c1c60f053a976ef73dc17b2618054734))
* substituir a construção de imagens Docker por imagens pré-construídas no compose.prod.yml ([3a71b45](https://github.com/uniespacos/app/commit/3a71b45f3d79af667f92a4b0db4f61eb4ad666f4))
* **tests:** adicionar verificação para método withoutVite no TestCase e corrigir formatação no ExampleTest ([12c114e](https://github.com/uniespacos/app/commit/12c114e1e018fd8b33ea16b293fe4668aaf57b5d))
* **tests:** remover espaço em branco desnecessário no método setUp e adicionar nova linha no final do arquivo ExampleTest ([9fd628d](https://github.com/uniespacos/app/commit/9fd628d8b995ecd9eba56c51f3eb7383670aee1d))
* Update .gitignore to include .gemini directory ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Update .gitignore to include .gemini directory ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Use docker compose wait for workspace service readiness ([3ba851e](https://github.com/uniespacos/app/commit/3ba851e289dcf1c55e9954deae09fc93812b1920))


### Miscellaneous Chores

* add queue-worker ([ee38933](https://github.com/uniespacos/app/commit/ee3893399e004bd32e6efbe390954e43a4febcb8))
* adicionando coluna campus a tabela setor ([2b8be1d](https://github.com/uniespacos/app/commit/2b8be1dcd5128c8b8d4c0fd2aacf31ff20abd181))
* adicionando coluna campus a tabela setor ([bc1b36e](https://github.com/uniespacos/app/commit/bc1b36eb80f05e958848c5347a494280b43e3ddb))
* adicionando novas tabelas, model, migrations e seeders ([0956658](https://github.com/uniespacos/app/commit/09566588fb5da3e3dc326060968111b593b4af77))
* adicionando novas tabelas, model, migrations e seeders. instituicao e unidade ([eefe1e5](https://github.com/uniespacos/app/commit/eefe1e5282d7302c1d069be3b113313011d51778))
* adicionando relacionamento model ([63f6d76](https://github.com/uniespacos/app/commit/63f6d76c017d17c7b948f0a7583f3e393d1662a4))
* adicionando tabela modulo e criando novos relacionamentos ([465ca03](https://github.com/uniespacos/app/commit/465ca034a370cbaf42fdd82d454feb03525e01a0))
* adicionar desabilitação de tipos explícitos do TypeScript em vários arquivos ([b093aed](https://github.com/uniespacos/app/commit/b093aed9f6d2767a7484294caaa3d449fc8df039))
* alterando env.example ([80d21a3](https://github.com/uniespacos/app/commit/80d21a3fe638e94667de307ecf2546d156a3ac50))
* atualizar dependências e adicionar composer.lock ao .gitignore ([e526dbf](https://github.com/uniespacos/app/commit/e526dbff8dd5faae3ad2745f3432c5a737ed9d39))
* atualizar dependências e ajustar configurações do TypeScript ([dc1a58a](https://github.com/uniespacos/app/commit/dc1a58a2a1b05159682bca135cacc12243cb6a72))
* configuração do ambiente de desenvolvimento ([798e276](https://github.com/uniespacos/app/commit/798e276466f2b7ec3c7da8479644a9fb98d321a6))
* Configurando ambiente ([ae266d9](https://github.com/uniespacos/app/commit/ae266d9497ba6eb7e65129b015becf877cfab2ec))
* Configurando docker e alterando readme.md ([2b5fec7](https://github.com/uniespacos/app/commit/2b5fec7ff800feef6dfec794cb9fc30a7e367d31))
* correções no banco de dados ([19c20c6](https://github.com/uniespacos/app/commit/19c20c6d731d668baf095787a4569f88ba928a3f))
* corrigindo dockerfile ([3d5bf14](https://github.com/uniespacos/app/commit/3d5bf14a6b53e4d83582cc9cb52ded5f4278c845))
* corrigindo env, ambiente dev ([5f59be1](https://github.com/uniespacos/app/commit/5f59be1a566f8a206f7c80d8186c788c99457b25))
* **deps:** update package-lock.json ([5760636](https://github.com/uniespacos/app/commit/5760636c92e5966d8a4f7ca42e2a9f1645773fa8))
* fazendo relacionamento entre Setor e Usuarios ([b0df97a](https://github.com/uniespacos/app/commit/b0df97acac3f2d9a16df03eda61d86461196f621))
* finalizando migrations e seeds banco ([9e95f68](https://github.com/uniespacos/app/commit/9e95f68e36e91a57a84f77778aff72acde4f51e6))
* fix conflits merge ([b8f015e](https://github.com/uniespacos/app/commit/b8f015ed26a58e4b2a9a7eb5322b29aa020a8cf1))
* **main:** release 1.1.0 ([#214](https://github.com/uniespacos/app/issues/214)) ([26f6917](https://github.com/uniespacos/app/commit/26f691743df05e44ee10056922f0bf337812eed4))
* mergeando nova atualização main ([e364d47](https://github.com/uniespacos/app/commit/e364d47525ed88e60346bd9cb0a7eb28cf59b819))
* Observação sobre instalação ([1563aa3](https://github.com/uniespacos/app/commit/1563aa380c112f971752c49d4e518c559d6f5223))
* remover eventos de pull_request e branches desnecessários do workflow de validação de produção ([a51e8b6](https://github.com/uniespacos/app/commit/a51e8b6da733f821a1b9eb016d4b1cba8ac4c4ff))
* subindo primeira versão ([559122a](https://github.com/uniespacos/app/commit/559122a5d79445412efc45adb9d5c996eb7e7a67))
* update dependencies and clean up code ([4e0d2c1](https://github.com/uniespacos/app/commit/4e0d2c108ba2336496776308a9f78ff2bb0d149f))
* update docs ([#118](https://github.com/uniespacos/app/issues/118)) ([e0507f0](https://github.com/uniespacos/app/commit/e0507f0ea8ce9833167ab9d77f454ad99548e1a7))
* update npm dependencies ([55a549e](https://github.com/uniespacos/app/commit/55a549ecf3d2016684c87f78c4ec93cea12a7f3c))

## [1.1.0](https://github.com/uniespacos/app/compare/v1.0.0...v1.1.0) (2026-03-09)


### Features

* add botão para navegar para semana atual ([7b14d27](https://github.com/uniespacos/app/commit/7b14d2714c888655c8717d16f92b7a439d96a030))
* add descricao ao espaco ([94809c3](https://github.com/uniespacos/app/commit/94809c33456a2a6ff82790bf7c180a77903a6dff))
* add Portainer deployment workflow ([2a353f1](https://github.com/uniespacos/app/commit/2a353f1d0a8dd1324d4f5383fcc5c490ce502436))
* add unidade_id e modulo_id as interfaces ([59dde78](https://github.com/uniespacos/app/commit/59dde7895588b33942f5346882782e4a68897e63))
* Add UniEspaços DevOps specialist skill documentation ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços DevOps specialist skill documentation ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Add UniEspaços documentation updater skill documentation ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços documentation updater skill documentation ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Add UniEspaços full-stack developer skill documentation ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Add UniEspaços full-stack developer skill documentation ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* adicionando campos a tabela reservas e corrigindo models ([8a8aa5a](https://github.com/uniespacos/app/commit/8a8aa5aab36609af38a4bd46c80940be6426f30f))
* adicionar arquivo de ambiente ao serviço web no compose.prod.yml ([f3468bb](https://github.com/uniespacos/app/commit/f3468bb47ad6305bab48471d526a2d0134b91dfb))
* adicionar configuração de ambiente e workflows para construção e publicação de imagens Docker ([0397b49](https://github.com/uniespacos/app/commit/0397b496d134d87823f59446dea395986117e167))
* adicionar configuração de ambiente para Docker Compose e criar arquivo stack.env ([5e0242f](https://github.com/uniespacos/app/commit/5e0242fa42fd72ccce183191df39472602850c99))
* adicionar configuração do Xdebug e melhorar o ambiente de desenvolvimento ([86c9b15](https://github.com/uniespacos/app/commit/86c9b152355d185eb526adac72df72de040807c2))
* adicionar diretrizes de segurança para UniEspaços e melhorar responsividade do componente Agenda ([#121](https://github.com/uniespacos/app/issues/121)) ([70e4f43](https://github.com/uniespacos/app/commit/70e4f435454d3727391a80aed245ec4f95d4f980))
* adicionar documentação para a habilidade de especialista em DevOps do UniEspaços ([62117d1](https://github.com/uniespacos/app/commit/62117d10e2cda355fbf86f1e2d603c378e675ca0))
* adicionar geração de certificados SSL auto-assinados e ajustar healthcheck do PostgreSQL ([b124683](https://github.com/uniespacos/app/commit/b124683b2cd79972f591b8259c18c8242064d569))
* adicionar seção de licença ao README e incluir arquivo LICENSE ([3cbbc66](https://github.com/uniespacos/app/commit/3cbbc660023856ed44d2f37a487c2cdcc50d6d50))
* adicionar variáveis WEB_PORT e WEB_PORT_SSL ao ambiente e atualizar compose.prod.yml para usá-las ([3023360](https://github.com/uniespacos/app/commit/30233601a52ec75ae58c27f4700ea2f0b29fcb23))
* adicionar verificação de prontidão do banco de dados Postgres no pipeline CI ([ffcc503](https://github.com/uniespacos/app/commit/ffcc5034166409199dca6f7b9fd724e457dd97d0))
* adicionar verificação de saúde ao worker de fila no Docker Compose ([dc96778](https://github.com/uniespacos/app/commit/dc967784c8174dfdd603c60c738e9b9498085f76))
* adicionar worker de fila ao Docker Compose e ajustar formatação do serviço adminer ([068a4c7](https://github.com/uniespacos/app/commit/068a4c74cca0376173ededb932fdf98a981d9fe9))
* adicionar workflow de validação de configuração de produção e ajustes no Docker Compose ([18d5588](https://github.com/uniespacos/app/commit/18d55888c24efdf34baaa35505a59d2ce146501e))
* aprimorar ambiente de desenvolvimento com Docker e scripts de inicialização ([29d1d6a](https://github.com/uniespacos/app/commit/29d1d6a371c66e612dad5191dd947b6b084b1d42))
* aprimorar geração e verificação de certificados SSL no workflow de produção ([a00882a](https://github.com/uniespacos/app/commit/a00882a0fd60cf968b189e5fe011a706170b86ec))
* aprimorar verificação e geração de certificados SSL no workflow de produção ([3dd4233](https://github.com/uniespacos/app/commit/3dd42333852d0fd3229b323af1e1054e266a17d2))
* atualizar caminhos do Dockerfile para usar variável PORTAINER_PATH ([c94d311](https://github.com/uniespacos/app/commit/c94d311b752605c7449fc7cfe086f4ccbc2d9f23))
* atualizar geração de certificados SSL e ajustar healthcheck do PostgreSQL ([a875be4](https://github.com/uniespacos/app/commit/a875be432ab11856327b31dc454da8058f389110))
* **ci:** adicionar backup de banco de dados e configuração de Nginx … ([#61](https://github.com/uniespacos/app/issues/61)) ([88000d2](https://github.com/uniespacos/app/commit/88000d2c16aafecb4daaddd5cd1a427b7b6263d4))
* **ci:** adicionar backup de banco de dados e configuração de Nginx para produção ([5b55494](https://github.com/uniespacos/app/commit/5b554944c6a9e169fe2c2331f4e2f40aab24838a))
* **ci:** adicionar instalação de dependências do Node e execução de testes frontend no workflow CI/CD ([3992f64](https://github.com/uniespacos/app/commit/3992f64c2cbc623e34928506ef709f36bbe6b960))
* **ci:** atualizar configuração do SSH para usar chave Ed25519 e adicionar verbosidade ao comando SSH ([d0806db](https://github.com/uniespacos/app/commit/d0806db730c17f428d5da9795fa8c062bf78bd99))
* **ci:** Consolidate and improve CI/CD pipeline ([d3d0164](https://github.com/uniespacos/app/commit/d3d0164577d02c034cbe24ad9e71c603e672b490))
* criando indices e jobs para melhor performace de manipulação dos eventos em torno de uma reserva ([9aef03c](https://github.com/uniespacos/app/commit/9aef03c08d1a0aa3ab9129df465d5af4afa284d1))
* **deps:** adicionar ts-node como dependência de desenvolvimento ([3998f8c](https://github.com/uniespacos/app/commit/3998f8c2e60dbbbdf5c43b12bf358b1b4222b94b))
* **docs:** add project roadmap and update documentation skills ([e5c1be5](https://github.com/uniespacos/app/commit/e5c1be55fd54d55a4cb0a6e5bcb58cea732fd7a2))
* implementar pipeline CI/CD completo com linting, testes e deploy ([d1d4618](https://github.com/uniespacos/app/commit/d1d4618bc7508561f06c8bf0a8cd30a0069c7bea))
* implementar pipeline CI/CD completo com verificação de qualidade, testes e deploy em produção ([9ff7546](https://github.com/uniespacos/app/commit/9ff754693758b9285769c9818f3e6bf56e179d61))
* Introduce PHP Laravel skill with extensive capabilities ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Introduce PHP Laravel skill with extensive capabilities ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* **nginx:** atualizar configuração do Nginx para redirecionamento HTTP e melhorar segurança ([fd53533](https://github.com/uniespacos/app/commit/fd535330c71c82cabcac187dfed5d3a730ddecb7))
* **nginx:** atualizar configuração do Nginx para suporte a SSL e redirecionamento HTTP para HTTPS ([502657b](https://github.com/uniespacos/app/commit/502657bb91a6affd351da99ed214d584e7ec6e36))
* **sidebar:** add unit tests for sidebar and fix cookie handling in tests ([5709191](https://github.com/uniespacos/app/commit/570919116a30fe42b01a893f2a6a77a9e5b6c902))
* **ssl:** adicionar suporte a variáveis de ambiente para caminhos de certificados SSL ([fc4e934](https://github.com/uniespacos/app/commit/fc4e9343aaef30b3b710a7c2c4455d858286b300))


### Bug Fixes

* adicionar suporte a pull requests nos workflows de CI/CD ([2bec595](https://github.com/uniespacos/app/commit/2bec5957ef45e813c674cceb714d087bd0c97657))
* ajustar comandos do Docker Compose para não reconstruir imagens desnecessariamente ([2e57474](https://github.com/uniespacos/app/commit/2e57474d2de0ef6099ffcac7bc53660c118f5e4a))
* ajustar formatação e espaçamento em workflows do GitHub ([5f34f9f](https://github.com/uniespacos/app/commit/5f34f9f468d01ec1e69f10f8b1468c9a5a5a98a6))
* ajustar validação e formatação do telefone no registro de usuário ([#116](https://github.com/uniespacos/app/issues/116)) ([f2c1f42](https://github.com/uniespacos/app/commit/f2c1f42b18858c8f64452f25124fc905e1dfc3a6))
* ajustar variáveis de ambiente no stack.env para correspondência com .env ([31e67ee](https://github.com/uniespacos/app/commit/31e67eef0b433e0bd80407bc64e3c53d52965686))
* alterando storage link para dentro do dockerfile php-fpm ([7586f11](https://github.com/uniespacos/app/commit/7586f118ca42af27c35f341b67681331e9a9bbf8))
* atualizar a versão do PHP para 8.4 e otimizar a cópia de arquivos no Dockerfile ([2558ff6](https://github.com/uniespacos/app/commit/2558ff6eb8496fdb232c867d64da2a65247dfb37))
* atualizar arquivos de ambiente para stack.env em serviços no Docker Compose ([5e5971a](https://github.com/uniespacos/app/commit/5e5971aac874c95921dca609089af9457dd7e99c))
* atualizar configuração de envio de e-mails para SMTP ([3a7dee2](https://github.com/uniespacos/app/commit/3a7dee2cbf43176e09c3dc05cd702d77ded6dc81))
* atualizar textos e rotas para a funcionalidade de redefinição de… ([#161](https://github.com/uniespacos/app/issues/161)) ([704eb6a](https://github.com/uniespacos/app/commit/704eb6a25e2986c245de52dae1baa9bf9fea899e))
* browser tab title not updating correctly ([#110](https://github.com/uniespacos/app/issues/110)) ([#115](https://github.com/uniespacos/app/issues/115)) ([7fddcca](https://github.com/uniespacos/app/commit/7fddcca880bc302aef8483eaa56f7c585c687acc))
* **ci:** adicionar condição para execução do job de build e push apenas em eventos de push ([f54c889](https://github.com/uniespacos/app/commit/f54c889278c6ce5057e5e4b15f7d4bc5dde784dd))
* **ci:** Adicionar etapa para corrigir permissões e ajustar variáveis de ambiente no docker-compose ([f3a0f2e](https://github.com/uniespacos/app/commit/f3a0f2e05675d8e7728b3b185f20c9e5cead038f))
* **ci:** adicionar instalação e configuração do cloudflared para proxy SSH no deploy ([3aa5e6b](https://github.com/uniespacos/app/commit/3aa5e6b54d25f02da24f02b5b0d9883f3d87ee50))
* **ci:** ajustar configuração do SSH para usar variáveis de ambiente com cloudflared ([504ce27](https://github.com/uniespacos/app/commit/504ce277d9e0e99b2dd9783a6a1c321d8de8831d))
* **ci:** Ajustar permissões de usuário para instalação de dependências PHP no workflow ([dd174bf](https://github.com/uniespacos/app/commit/dd174bfda7f3e6050df8043cd821735354a76e68))
* **ci:** atualizar chave APP_KEY e ajustar estrutura do diretório de build no workflow CI/CD ([53ed3d5](https://github.com/uniespacos/app/commit/53ed3d571b22440ad578ace147311548ece2ab8b))
* **ci:** Atualizar comando de correção de permissões para incluir diretório vendor ([eb73265](https://github.com/uniespacos/app/commit/eb7326564c9f6b9eda06140bd6e868408b91927a))
* **ci:** corrigir comando de execução de testes para usar bash e configurar NVM ([a447d98](https://github.com/uniespacos/app/commit/a447d98bffd268b536ecd665c1f1c4ed4e56b6a1))
* **ci:** criar e definir permissões para diretórios graváveis no workflow de testes ([f459272](https://github.com/uniespacos/app/commit/f459272042d254ef76710caa3bfe68898053c167))
* **ci:** Ensure workspace is ready before composer install and correct ci.yml structure ([d93e20f](https://github.com/uniespacos/app/commit/d93e20f5e27417241e69697956978ed71ddba9dc))
* **ci:** expor UID e GID no workflow de testes para garantir permissões corretas ([859324a](https://github.com/uniespacos/app/commit/859324a3f72601d523fbe723d7e1ce4870954c26))
* **ci:** Improve workspace readiness check with timeout and health status verification ([0bc1223](https://github.com/uniespacos/app/commit/0bc12234ea2f5daed6e14b4e3fa844ee04f4e5db))
* **ci:** mover variáveis de ambiente para a seção correta no job de deploy para staging ([c170ff8](https://github.com/uniespacos/app/commit/c170ff83e5fb296711c88a11878a1c8e0bd9eaaa))
* **ci:** refatorar etapas de configuração e teste no workflow CI/CD para melhorar a legibilidade e a manutenção ([9a5cf91](https://github.com/uniespacos/app/commit/9a5cf917b670023b28ff17cf67aaeeb2a7f98229))
* **ci:** remover espaços em branco desnecessários e ajustar formatação no workflow CI/CD ([59baffc](https://github.com/uniespacos/app/commit/59baffc7ad44df98212ab4311bbc650d7241b95b))
* **ci:** remover etapas de formatação e depuração do container, mantendo a correção de permissões ([69117ac](https://github.com/uniespacos/app/commit/69117ac337fc2138c5662314a3d34753bbd8396a))
* **ci:** Reorganizar etapa de correção de permissões para garantir execução correta no workflow ([921c379](https://github.com/uniespacos/app/commit/921c37929b3939b451cd1e78024bf24e61b8ac6d))
* **ci:** Separate build and startup steps for services and add debug logs ([8ee21c7](https://github.com/uniespacos/app/commit/8ee21c7b420b1b2647adba72fa05b96625500957))
* **ci:** Set permissions for workspace directory in CI workflow ([e3ad8fd](https://github.com/uniespacos/app/commit/e3ad8fddd4a3ef8356ab187b8447bc7a8fba918a))
* **ci:** Set write permissions for Laravel directories in CI workflow ([5d3e34f](https://github.com/uniespacos/app/commit/5d3e34fcb5df7f8581027f76228e25aa17f37983))
* correção bug avaliarreserva recorrente ([6a20687](https://github.com/uniespacos/app/commit/6a206876e8cd68f16d3a42b04392d12009b364ff))
* correção de logo do uniespacos ([08ddf43](https://github.com/uniespacos/app/commit/08ddf43e68cdb5caf28c426a3101736b82d58f6c))
* correção no slot header com o horario ([b3fc0ad](https://github.com/uniespacos/app/commit/b3fc0ad4d3f6f30025009c141a47bfc613dfe0f8))
* correção nome de modulo EspacoCard ([bd5f589](https://github.com/uniespacos/app/commit/bd5f589383a25181cf5a7224ccdcae07fdfb9bbc))
* correção slotcell ([8285851](https://github.com/uniespacos/app/commit/82858513b1bb3cf5d7f4aa91f3df79a540b254ce))
* corrigindo logica de filtro de busca de espaços ([0749f8f](https://github.com/uniespacos/app/commit/0749f8f836b35ce74a60be97faa29f77ce22a159))
* corrigir a formatação do bloco de código no README.md ([fb45fdf](https://github.com/uniespacos/app/commit/fb45fdfa67adcdce6842c3d3e20798e36b19e338))
* corrigir branches em workflows para usar 'development' ao invés de 'develop' e remover push desnecessário no deploy ([c004b76](https://github.com/uniespacos/app/commit/c004b76a5f149ed25b93493a226706e35fbf4e3d))
* corrigir caminhos do Dockerfile para caminhos relativos no compose.prod.yml ([8bbc815](https://github.com/uniespacos/app/commit/8bbc8157f224244144709db7fd96b0a99493e03e))
* corrigir configuração do workflow de validação de produção e ajustar variáveis de ambiente ([2a1d55d](https://github.com/uniespacos/app/commit/2a1d55d763153910f8161f94c30824f3d932d97c))
* corrigir cópia do arquivo .env para o ambiente de CI ([260a98e](https://github.com/uniespacos/app/commit/260a98e7386f7d7824dee52a22ef63b46795dec8))
* corrigir criação do arquivo .env para o ambiente de CI e ajustar variáveis críticas ([9b34863](https://github.com/uniespacos/app/commit/9b34863483f13058fa74dbf6b536ef8a0fc317ef))
* corrigir variáveis de autenticação no template de implantação do Portainer ([2cacbb5](https://github.com/uniespacos/app/commit/2cacbb531476eb78840624872a43128a2d2d484d))
* ensure staging deployment uses development image tag ([#65](https://github.com/uniespacos/app/issues/65)) ([71827f5](https://github.com/uniespacos/app/commit/71827f540a3194c013d82c48a6210452f813dc74))
* espacos favoritos, redirecionando para agenda de espaco ([c444d5a](https://github.com/uniespacos/app/commit/c444d5a9ee3830d9b44b6cd070c055a6b2964b15))
* espacos que gerencio ([860fb24](https://github.com/uniespacos/app/commit/860fb240a4363362b5474e1a3dbfe3c13cf5963c))
* Import useCallback hook ([#114](https://github.com/uniespacos/app/issues/114)) ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* otimizar a geração de arquivos .env e stack.env no workflow de validação de produção ([da2aa3e](https://github.com/uniespacos/app/commit/da2aa3ea1059ef5da56dfcd6e4d340eec538d5f1))
* remove console.log ([ad7f504](https://github.com/uniespacos/app/commit/ad7f504731c9b15402c7f751b6826860c337b7a0))
* removendo reservas inativas do dashboard ([03ed7e7](https://github.com/uniespacos/app/commit/03ed7e768c2cdd74f514598e0d311c35cbd25df6))
* removendo reservas inativas do minhas reservas ([e8fe93e](https://github.com/uniespacos/app/commit/e8fe93efbcf19a074ac0b2bd7828abf0408c2b5a))
* remover a propriedade "peer" de várias dependências no package-lock.json ([6ff4527](https://github.com/uniespacos/app/commit/6ff452739c8f831d05600421b7a55216e7863aaa))
* remover tipo não utilizado "@types/testing-library__jest-dom" do tsconfig.json ([4818d26](https://github.com/uniespacos/app/commit/4818d26e17013ea89775443650b24260bfa1f142))
* remover variáveis de porta do serviço web no compose.prod.yml ([8cb4988](https://github.com/uniespacos/app/commit/8cb4988c1161443bb43d30823581cea154536752))
* **reservations:** Resolve date selection and recurrence bugs ([#113](https://github.com/uniespacos/app/issues/113)) ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Resolve test suite errors ([bcfb586](https://github.com/uniespacos/app/commit/bcfb58635c2afe45367c9c069439da629b973137))
* set default locale to pt-BR for Calendar component ([#97](https://github.com/uniespacos/app/issues/97)) ([73f5db5](https://github.com/uniespacos/app/commit/73f5db523c854dd39d06f212dc0230c4685b00fa))
* Setup PostgreSQL service for CI tests and add missing ReservaMiddleware ([c903196](https://github.com/uniespacos/app/commit/c9031968c8e9598f99c2e2e68cd55c14bbfe2dc1))
* **sidebar:** persist state using cookies ([2b80efe](https://github.com/uniespacos/app/commit/2b80efe5c1c60f053a976ef73dc17b2618054734))
* substituir a construção de imagens Docker por imagens pré-construídas no compose.prod.yml ([3a71b45](https://github.com/uniespacos/app/commit/3a71b45f3d79af667f92a4b0db4f61eb4ad666f4))
* **tests:** adicionar verificação para método withoutVite no TestCase e corrigir formatação no ExampleTest ([12c114e](https://github.com/uniespacos/app/commit/12c114e1e018fd8b33ea16b293fe4668aaf57b5d))
* **tests:** remover espaço em branco desnecessário no método setUp e adicionar nova linha no final do arquivo ExampleTest ([9fd628d](https://github.com/uniespacos/app/commit/9fd628d8b995ecd9eba56c51f3eb7383670aee1d))
* Update .gitignore to include .gemini directory ([8af1bbb](https://github.com/uniespacos/app/commit/8af1bbb44ecaec1f9d69fa009e6c927702a67423))
* Update .gitignore to include .gemini directory ([9fbac1e](https://github.com/uniespacos/app/commit/9fbac1ea53f24f5f949a08cd5d9c9f2b8f306380))
* Use docker compose wait for workspace service readiness ([3ba851e](https://github.com/uniespacos/app/commit/3ba851e289dcf1c55e9954deae09fc93812b1920))


### Miscellaneous Chores

* add queue-worker ([ee38933](https://github.com/uniespacos/app/commit/ee3893399e004bd32e6efbe390954e43a4febcb8))
* adicionar desabilitação de tipos explícitos do TypeScript em vários arquivos ([b093aed](https://github.com/uniespacos/app/commit/b093aed9f6d2767a7484294caaa3d449fc8df039))
* atualizar dependências e ajustar configurações do TypeScript ([dc1a58a](https://github.com/uniespacos/app/commit/dc1a58a2a1b05159682bca135cacc12243cb6a72))
* **deps:** update package-lock.json ([5760636](https://github.com/uniespacos/app/commit/5760636c92e5966d8a4f7ca42e2a9f1645773fa8))
* remover eventos de pull_request e branches desnecessários do workflow de validação de produção ([a51e8b6](https://github.com/uniespacos/app/commit/a51e8b6da733f821a1b9eb016d4b1cba8ac4c4ff))
* update dependencies and clean up code ([4e0d2c1](https://github.com/uniespacos/app/commit/4e0d2c108ba2336496776308a9f78ff2bb0d149f))
* update docs ([#118](https://github.com/uniespacos/app/issues/118)) ([e0507f0](https://github.com/uniespacos/app/commit/e0507f0ea8ce9833167ab9d77f454ad99548e1a7))
* update npm dependencies ([55a549e](https://github.com/uniespacos/app/commit/55a549ecf3d2016684c87f78c4ec93cea12a7f3c))
