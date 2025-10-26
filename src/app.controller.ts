import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { AppService } from './app.service';

interface Jugador {
  id: number;
  nombre: string;
  edad: number;
  equipo: string;
  URLimagen: string;
  dribling: number;
  velocidad: number;
  regate: number;
  altura: number;
}

interface Equipo {
  id: number;
  pais: string;
  confederacion: string;
  vecesCampeon: number;
  URLescudo: string;
}

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
  private Equipos: Equipo[] = [
    { id: 1, pais: 'Alemania', confederacion: 'UEFA', vecesCampeon: 4, URLescudo: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fes.vexels.com%2Fpng-svg%2Fvista-previa%2F152460%2Flogotipo-del-equipo-de-futbol-de-alemania&psig=AOvVaw31Z5fi8Aw7TFsl0t3NmUAv&ust=1761590595558000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKj5mb6NwZADFQAAAAAdAAAAABAE' },
    { id: 2, pais: 'Colombia', confederacion: 'CONMEBOL', vecesCampeon: 3, URLescudo: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fes.wikipedia.org%2Fwiki%2FArchivo%3AEscudo_de_la_Federaci%25C3%25B3n_Colombiana_de_F%25C3%25BAtbol.png&psig=AOvVaw2dukudaBlOfE_c2bTMCr6a&ust=1761590577972000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCOj09LWNwZADFQAAAAAdAAAAABAE' },
    { id: 3, pais: 'Argentina', confederacion: 'CONMEBOL', vecesCampeon: 3, URLescudo: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fworldvectorlogo.com%2Fes%2Flogo%2Fargentina-national-football-team-logo&psig=AOvVaw17XSFcV1VW5J06pt5rZC2s&ust=1761590565605000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCPDO9q-NwZADFQAAAAAdAAAAABAE' },
    { id: 4, pais: 'Brasil', confederacion: 'CONMEBOL', vecesCampeon: 5, URLescudo: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fes.wikipedia.org%2Fwiki%2FConfederaci%25C3%25B3n_Brasile%25C3%25B1a_de_F%25C3%25BAtbol&psig=AOvVaw2ZNkc4985ap0LbqeJ07W1G&ust=1761590548768000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCOjroaiNwZADFQAAAAAdAAAAABAE' },
    { id: 5, pais: 'Chile', confederacion: 'CONMEBOL', vecesCampeon: 0, URLescudo: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fes.wikipedia.org%2Fwiki%2FArchivo%3ALogo_de_la_Federaci%25C3%25B3n_de_F%25C3%25BAtbol_de_Chile.png&psig=AOvVaw2_VHOqUuDexYe2Ndfiyd9s&ust=1761590533884000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKiL7qCNwZADFQAAAAAdAAAAABAE' },
    { id: 6, pais: 'España', confederacion: 'UEFA', vecesCampeon: 1, URLescudo: 'https://www.google.com/url?sa=i&url=https%3A%2F%2F1000marcas.net%2Fspain-national-football-team-logo%2F&psig=AOvVaw35WdxK0epBd-OMVdHAYFr0&ust=1761590516505000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCIDP2JiNwZADFQAAAAAdAAAAABAE' },
    
  ];

  private Jugadores: Jugador[] = [
    { id: 1, nombre: 'Noah Atubolu', edad:30, equipo: 'Alemania', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.bundesliga.com%2Fes%2Fbundesliga%2Fjugador%2Fnoah-atubolu&psig=AOvVaw0lsNlNL_dxXM7l5kqMji7d&ust=1761590617164000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCOjA9siNwZADFQAAAAAdAAAAABAE', dribling: 90, velocidad:30, regate:56, altura: 170 },
    { id: 2, nombre: 'Alexander Nübel', edad:35, equipo: 'Alemania', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Ffcbayern.com%2Fes%2Fteams%2Ffirst-team%2Fformer-players%2Falexander-nuebel&psig=AOvVaw0TS0Uc-c6Y0A0YeYcBaoma&ust=1761590634547000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCJD0jtGNwZADFQAAAAAdAAAAABAE', dribling: 50, velocidad:40, regate:54, altura: 175 },
    { id: 3, nombre: 'Finn Dahmen', edad:39, equipo: 'Alemania', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.livefutbol.com%2Fficha_jugador%2Ffinn-dahmen%2F&psig=AOvVaw2eqCw8apMGPUKbjMb_poLB&ust=1761590648693000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKiMmdiNwZADFQAAAAAdAAAAABAE', dribling: 50, velocidad:40, regate:54, altura: 175 },
    { id: 4, nombre: 'Oliver Baumann', edad:50, equipo: 'Alemania', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fes.uefa.com%2Fuefanationsleague%2Fteams%2Fplayers%2F250005333--oliver-baumann%2F&psig=AOvVaw3Md3Eoa8qk7prH6nq6OW39&ust=1761590666395000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCJjmxuCNwZADFQAAAAAdAAAAABAE', dribling: 30, velocidad:29, regate:50, altura: 185 },
    { id: 5, nombre: 'Jonathan Tah', edad:49, equipo: 'Alemania', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Ffcbayern.com%2Fes%2Fteams%2Ffirst-team%2Fjonathan-tah&psig=AOvVaw3UXHaeEzggCA1CPzbtJxbU&ust=1761590683926000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKCBs-iNwZADFQAAAAAdAAAAABAE', dribling: 40, velocidad:39, regate:30, altura: 187 },
    { id: 6, nombre: 'Jhon Lucumí', edad:20, equipo: 'Colombia', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.livefutbol.com%2Fficha_jugador%2Fjhon-lucumi%2F&psig=AOvVaw3-VdjIjpMjHqGd6WqVpys5&ust=1761590697903000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCLDAoPCNwZADFQAAAAAdAAAAABAE', dribling: 26, velocidad:24, regate:40, altura: 167 },
    { id: 7, nombre: 'Davinson Sánchez', edad:32, equipo: 'Colombia', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fsorare.com%2Fes%2Ffootball%2Fplayers%2Fdavinson-sanchez-mina%2Fhistory&psig=AOvVaw1D5qhRnFMvvgS3ai2PBUlL&ust=1761590717054000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKis1fiNwZADFQAAAAAdAAAAABAX', dribling: 57, velocidad:44, regate:35, altura: 172 },
    { id: 8, nombre: 'Yerson Mosquera', edad:32, equipo: 'Colombia', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fcaracol.com.co%2Fprograma%2F2022%2F08%2F16%2Fel_vbar%2F1660683963_576860.html&psig=AOvVaw2kfUxD7YFOSOgMzAUrG-BA&ust=1761590736868000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMiI-oGOwZADFQAAAAAdAAAAABAE', dribling: 57, velocidad:44, regate:35, altura: 172 },
    { id: 9, nombre: 'Richard Ríos', edad:32, equipo: 'Colombia', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fes.wikipedia.org%2Fwiki%2FRichard_R%25C3%25ADos&psig=AOvVaw0XbBOpKHYBaRD6sK9Hjooz&ust=1761590754561000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCIjGhoyOwZADFQAAAAAdAAAAABAE', dribling: 57, velocidad:44, regate:35, altura: 172 },
    { id: 10, nombre: 'James Rodríguez', edad:32, equipo: 'Colombia', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Ffutbol.fandom.com%2Fes%2Fwiki%2FJames_Rodr%25C3%25ADguez&psig=AOvVaw0Lzfiw3dgNRH7mB0QcOzRM&ust=1761590773978000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMCUs5OOwZADFQAAAAAdAAAAABAE', dribling: 57, velocidad:44, regate:35, altura: 172 },
    { id: 11, nombre: 'Emiliano Martínez', edad:32, equipo: 'Argentina', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.footballdatabase.eu%2Fes%2Fjugador%2Fdetalles%2F150335-emiliano-martinez&psig=AOvVaw1uVk0p8X3rfc9ORszDK-U7&ust=1761590791544000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCLCroJyOwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 12, nombre: 'Gerónimo Rulli', edad:32, equipo: 'Argentina', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.espn.com.co%2Ffutbol%2Fjugador%2F_%2Fid%2F167192%2Fgeronimo-rulli&psig=AOvVaw2gKlj4TNesVy5JwgZ6ZyiT&ust=1761590815739000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMj7taeOwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 13, nombre: 'Cristian Romero', edad:32, equipo: 'Argentina', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.tottenhamhotspur.com%2Fteams%2Fmen%2Fplayers%2Fcristian-romero%2F&psig=AOvVaw31NbH1_96QVqHnEeK5vkwt&ust=1761590835404000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCJjpz7COwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 14, nombre: 'Marcos Senesi', edad:32, equipo: 'Argentina', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.espn.com.co%2Ffutbol%2Fjugador%2F_%2Fid%2F233945%2Fmarcos-senesi&psig=AOvVaw0Pb4WMWbcaGeXd-CX1skSp&ust=1761590852411000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMCo5LiOwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 15, nombre: 'Leonardo Balerdi', edad:32, equipo: 'Argentina', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.livefutbol.com%2Fficha_jugador%2Fleonardo-balerdi%2F4%2F&psig=AOvVaw2Z6u38MZPYanWPNZRZnZBK&ust=1761590865757000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCIi4wr-OwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 16, nombre: 'Bento', edad:32, equipo: 'Brasil', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fas.com%2Ffutbol%2Finternacional%2Fbento-prepara-su-llegada-a-europa-tras-debutar-con-brasil-n%2F&psig=AOvVaw2j71Kfs_FwSm-KYWS6VaRr&ust=1761590889689000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCJjA4sqOwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 17, nombre: 'Hugo Souza', edad:32, equipo: 'Brasil', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.footballdatabase.eu%2Fes%2Fjugador%2Fdetalles%2F322654--hugo_souza&psig=AOvVaw3APSG1taWVdbmTiBmlHnRe&ust=1761590907338000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCJiGh9OOwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 18, nombre: 'John Victor', edad:32, equipo: 'Brasil', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fes.wikipedia.org%2Fwiki%2FJohn_%2528futbolista%2529&psig=AOvVaw3qohMm3eUPP7C9IgjP_LHo&ust=1761590924009000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCPDTkduOwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 19, nombre: 'Lucas Beraldo', edad:32, equipo: 'Brasil', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fes.wikipedia.org%2Fwiki%2FLucas_Beraldo&psig=AOvVaw2nLWQYVtRtMQCwaavp6Ctx&ust=1761590941675000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKDCzeOOwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 20, nombre: 'Carlos Augusto', edad:32, equipo: 'Brasil', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fes.wikipedia.org%2Fwiki%2FCarlos_Augusto&psig=AOvVaw28ezgiaKiz5yswMysdBpgF&ust=1761590960820000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKCPw-yOwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 21, nombre: 'Thomas Gillier', edad:32, equipo: 'Chile', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.latercera.com%2Fel-deportivo%2Fnoticia%2Fthomas-gillier-muchas-veces-los-jovenes-quieren-ser-libres-y-no-tomar-responsabilidades-yo-veo-la-madurez-asumiendolas%2F55OM5MR2ZRCRZCZZWMZTFPN5YM%2F&psig=AOvVaw3r0_-h9U92JbSI-DQ7_IiL&ust=1761590975103000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCJjHuPOOwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 22, nombre: 'Guillermo Maripán', edad:32, equipo: 'Chile', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.instagram.com%2Fp%2FDCk3vXrObm3%2F&psig=AOvVaw3h7f2traJptPrgPtPLzKCx&ust=1761590993359000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCLC09_uOwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 23, nombre: 'Francisco Sierralta', edad:32, equipo: 'Chile', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.instagram.com%2Fp%2FC-jfcAuxmsv%2F&psig=AOvVaw2obg1J9cL6Uq2bZuDKbS5J&ust=1761591012050000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCOjKhoWPwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 24, nombre: 'Gabriel Suazo', edad:32, equipo: 'Chile', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.instagram.com%2Fp%2FDEYeJgixMj7%2F&psig=AOvVaw0Zrf6Mtup4nQOR9hrH75Mq&ust=1761591028297000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKC204yPwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 25, nombre: 'Fabián Hormazábal', edad:32, equipo: 'Chile', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.instagram.com%2Freel%2FC-3E1yiPBuf%2F&psig=AOvVaw0mHAWdJ1cjMnSQT65OVM_l&ust=1761591043485000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCNiN_ZOPwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 26, nombre: 'Jonathan España', edad:32, equipo: 'España', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fes.soccerwiki.org%2Fplayer.php%3Fpid%3D61904&psig=AOvVaw2QizwJYznXO0o1mAJVDE_G&ust=1761591061302000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCOjM5J2PwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 27, nombre: 'Miguel Ángel España', edad:32, equipo: 'España', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Frfef.es%2Fes%2Fselecciones%2Fjugadores%2Fmiguel-angel-espana-0&psig=AOvVaw2lbVX-xkbgkq1joMclZ8ZF&ust=1761591080450000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMD30KWPwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 28, nombre: 'Harrison Perea', edad:32, equipo: 'España', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.msn.com%2Fes-co%2Fnoticias%2Fother%2Fsin-perea-ni-emilio-enfocados-todo-se-derrumb%25C3%25B3-vea-1x1-de-colombia%2Far-AA1OyLwI&psig=AOvVaw3S5zUKBEkSgt1S1j_H9T93&ust=1761591097556000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKDs262PwZADFQAAAAAdAAAAABAX', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 29, nombre: 'Daniel España', edad:32, equipo: 'España', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fdeportes.estepona.es%2Fdaniel-munoz-estara-con-la-seleccion-espanola-de-futbol-para-disputar-el-mundial-sub-17%2F&psig=AOvVaw3HZp01z9cixuDaAOeZjWWM&ust=1761591120125000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCPioubiPwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
    { id: 30, nombre: 'Milton James', edad:32, equipo: 'España', URLimagen: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.gettyimages.com.mx%2Ffotos%2Fjames-milton%3Fpage%3D2&psig=AOvVaw2fUBw6V0d8jNfWFCxvnpw5&ust=1761591137967000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMDd2MGPwZADFQAAAAAdAAAAABAE', dribling: 34, velocidad:29, regate:65, altura: 169 },
  ];

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('allselecciones')
  getSelecciones() {
    return this.Equipos;
  }

  @Get('seleccion/:id')
  getSeleccion(@Param('id') id: string) {
    const equipo = this.Equipos.find(e => e.id === parseInt(id));
    return equipo || { mensaje: 'Equipo no encontrado' };
  }

  @Get('alljugadores')
  getJugadores() {
    return this.Jugadores;
  }

  @Get('jugador/:id')
  getJugador(@Param('id') id: string) {
    const jugador = this.Jugadores.find(j => j.id == parseInt(id));
    return jugador || { mensaje: 'Jugador no encontrado' };
  }

}
