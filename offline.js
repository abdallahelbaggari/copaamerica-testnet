/* CopaAmerica offline screen. A small banner while the phone is offline; the full screen appears only when
   something the user tapped needs the internet. Closes by itself when the connection returns. */
(function () {
  'use strict';
  if (window.OFFL) return;
  var C = {"name": "CopaAmerica", "logo": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAgGUlEQVR42u2dd5Bc13Xmf/e+13lywAwwgzADkAARGcEgUMxBTJJW0lIuWeXatctlu0zZK7rKVbbWu1uWa6vsUtwtybbKrl1tsCyJChYVKIkQQZAAKYIBIIAhwgwwmJynZzq+cO/+8XpmOrzuCT2gvCV2FcL0vL793jnf+e6555x7rqCa12/9p3DToRP7NwdSD7YGrJtN9GaJ2xYQuj4gdI1EozUIAWgNCNDeR7XO/YeF9/XSjyz9Sue/qYu+X/v8Thd8cPFtoTUakfs3f4zcNwgQipIvXxjO0iJhuyLuaDFma3llKm2+PpCKPDf32oFT/OS/ZdcqQrGWDzV97ZHr9kbnnmg07A82mfb+lpAdC0mF1AqpNTL/zguElf+WJ3iNRmh/mfpowkcBFZRQaYgy1/gqOIcRhUAhcLUk6womU0Zy0gqcmsqa3z8Tr/2XxGdf7LmqCgj+/YeuvTU69Qc7IslPboxaTWFchKuwXElGSdJKknYN0sogo+QiqBcfRuchfgHb2lMD2lNGqRXovFvVhYLUPtKtqPg89PuMW3BreRYpBISkS9RURKQiYriEDUXQ0CghyCiDsXlj6vx85H8dH6/7Cn/z4oX1VcCXPlF3a8vQ718TSvzRllh2Y1jZ2K5gygkylAkzmI0waoXIaonWAleD0jm7LjLlssLSOfEUW4ouNQ/vrXzaqqC4xe/WvhRVOq7/fUqhMdAIAUHhsjFs0RnJsDmapTnkEDA0aW1yOR4YOT8b/fJbZ1u/wv/5yVzVCgh89cMH7qwf/+pNDYnba8niuDBqhXkz0cClTJSsK9GARC8Npr3/+z9QPvLLCSiPmyFHUcUCokgBouAaUaxQCpFdftzCzyxYqM77Tq2FBzA8y+iOpbmxMcnGaBbDgHnH5MRY5KWjY02/z+eOnK4kX6PSLzd87QMP3NMw+c83N8ztiSibsWyIl+eaeXmumVErjEYg0UjhmanIKUHkbFmUcIBYFLxYnnwXzb/496KEYpYozbsHUYquPAoSZcYtuFctCr5LLPIT3vPm/nWVYDwT5Nx8hFnLpNZwaQrYbKp1tkQN5/GxA12n7ZeH+latgG3/+OCTdzVO/4+9NfNt0nHpSdfyk5l2BrMRNAJD5E2evt6I8KUUP6GICggsUMYisim9RucZtdaF7JWHfFFmXHTx94qSexG5a/PHFUIjAaUFI+kgvXMRakyHtlCWjphd3xByH5u7YdvF+aPDPStWQOvXHn/4/Q2TX98VSzYoR/NGooEX4q1kleEJvnjSqij8HJq0n2Oj/d3HonGXaEUXCl+XWhhF00IJOHzGLZ1nRMG4Ojeu8FOqWFKXgSbrCvrmIwSkpj1k0RZxIkFTPzS0Z8db2WODF5dVQPQrH7nhUMP4t/bXzje7juaVuSaOzTV7qKcyQitOpj6ey8qQ71GKKJnIxcqQv4xFlSK/9Jn8kF/qwno/L1jD5fkwaOiMZGiJOmHg/r7du5/n1f7R8gr40ifqDjUP/dPBhvh1huPydrKel+abC3nXF/lL6CtGfh5I8h5vNcgXhcj3QWgl5Gudm2wrIn+J8/MHWgny/TyuBVkNJkNETZdNYYu2GrcG5ewZ2Hrbt3nznOWrgDs+0fintzfFPxl2bXozMZ6Pb0BpkefdVEL+rwfnl0N+sTe3AJGBVIiWsM2GkE1LTG3NiFRm9IWxIyUKaPzKo3tvq5/9u43BdGTSDvDjmXaSroFREfm/vpy//FrDswRHSYZTQbbFMjQFHTT6QP+e3c9ax69MLFAWILiudv7TW2qzja4LbyYambUDGH5K1yvhfO27Aq6IfK0L1hDCd/GmC2lI62X9+IIVbT7ydSXO1+WRr5cTfuF1BpqZrMHrkzW4rmZrg9N0bW386YVvlgAb/u7hfdeEEx8LuTYjVph3UrUYQhc9cDHn48P5izIp4XztJ9Cicb1rRI5/867RojSYVIHz/cctCgDqYsHqwgiED52tBPlaixIhGAJ6ZiMMp4NEcNjZkP5Y01MHdy8qoCuS+mhHjV1ju4LX5xvIKLnkaq4S+avmfL0Kzq+E/JyUxWqRr9cL+eXmPC9KkHYlJyZqsF1BR51b29GYftL73d88HWs2sh8M4TBlB+jPRjFQZZBfjvMpfTi9WuRTiHxfzmd5zq+IfH+LWg/kL11feI3OWZYhNJfmw0xmTCLSpTXsPMFjj0VlQ23PTS0Ba5d0FUNWhKySZb/0Pc6vwPk+8SaRfy8asq5gMBFCak1ryN4V6RrfLzuCmUMbInbIUoLBTKRoon+P89fC+RqxiPz8sbSGwUSQrAttNU64M5Y5ZLaY1oGQ1GRsg1E7VJpMWSPn6xUjdJ38/KJxdbkVboGfr5enszVwfqH7vHT/UsBwKkDGkYRMTXPEvVGaQm2X2iXjSrJKFkYw/3/gfP2vk/NLrmWJhjKOwEBhCrXDNNFbDa1JKSOXRCld6S/L+awG+blw8SpjOx6iNUpr7yG1xs09naFlLsS9tGovDEiXcj5Vcb7wSW2KssjPH1dpSDkGzTiYgi4zKFSd1JqUa6DUghB+9bGdRSErL1MelAFM06QmEKM2GMU0JdL0FvLKcbEtl0Q2xbyVwHFsLMdGozGERObPalWucLUWhfkIluax4rgYupSjlBKkHIkUEDJUjRkyVBA0WSW9uI/Qv1LO1xpc5SCFpCYYY1NtG5vrWtlW30xnbQ1tYUlDEC5ngsw5ngLqDJdt4SyzFoylFQNzCS7NTjEwO8ZwfJRkNomjXExhIMS7x/kl4+ZStRnHU1BQqqAp8TPHdz+2o/HQHpAm17RsY8+Gbq5vaWFXvWBLJMWm4Ax14gKmmgQ3zlN9HbwyHQYEtzWneWrfEJj1OKKFOd3OcLad/lQXPbOKk2MTnB7rpXeiH8u1MaRELHgvYhWcX0S9vtTkg/z8OSl/6pBoafrFwd9NztcalFIIBNc0beN9m/dxsK2ZG+un2R54k5g6A/YAJCZBZQAX24E3hq/j9ckmj56y0zhbewiYEMCgWYZoDmxgX10n9zTs4eLGa3lj5i5eHZni5csn6Z3ox9UuhpBXnfMX1jlLLrsuGMP0qw7Ij5FfTc7XWuMol7ZoM+/bcgP3b+7gUNMkXcazmJnjkBmB3BxQMLsKgSkDkMOPKQML1V+gXXBT4FwGLhOTxzgQ2Miettu4o+UgB9vv4ad9V3jp0uuMJ6Y8WiqL6uo4Xy8uyIoKzPJAauYLr+DzV5nzVc7lOtB2HR+69gbub7PZH36RYPp5SA4s3cyaSsfyHSAF2SFM6xl2hn5J16b72Nd4E/s2PMp3z77G6ZFzXoJ9QczryPklVR8+i1az1LzKpxLXi/MXuP7ubbfwsR07eKi1jxbrWYif8hBfjeArKSMzQND6OrdET9J17aNsqb2Db55t5hcXXsVxbaSQ68r5ovgziy710tim1oXLdO1b9rF+nO8qRcgI8cg1d/Bb127krrpXCCa+D9bY+gveTxFaQeJNWkLDPNnxQdojNxELhvnR2aNYdnZJCevB+WUsKj/SbBarWPgUYa4X53vCD/KhXe/nd3c1cWv4F4j49zzOvpqC91NEdoyg8795oDFB5IY7Ccm7+e7bL5C1sxhCrA/n69Iir6XiSJFTgE8wT1wlzjelycM73sfv7mzmtvBhmPseqOy7K/x8JagUzD3DoXoXsf9uss4hfnD6BVzlIoWonvP9whpFwjYLSrEXK8bWl/N1zvG9Z9st/Paudm6NHoXZ74HO8it/qSzMfp87GoIkD7yPRPZWfv7OyzlZiCUffi2c75dP0YW6MEuQfxX8fFcp9rbt5OPXbueuuhOI2e/86xD+4rNkEHPf5d7mWib3HWAkPsmpoR5MaRQm7tfA+b7IL7AArZcWCJUWYmuM7Sjl0hpr5iPX3sBDLVcwE98HN/mroZ1KLyeBmfg+D29spX/fLYzOTTAxP+Ut1kqqQlbG+SW1prpYMRpZQlN6/XK4WmmkMLhr6408stGm0fohZIfXRfiVPOa1T8xDNLk/5tFtmru234QUcjEK6xczEmVcTYqVoYvShXmXSv9QxHrE88FVLtubtvDQ5o3sDp6A1JvVC19DwNA0BNzFt5pMrz6/ak0IIPkGe6Jv8vCOzexo2YrruqW3kGfxFTk/P7am/bJyXsK+oBKs4KIqcrhKa0wjwO0du3lf0yRG+nlQbvVIlTCcCTJnG4s3G7cNhjPBEjitbVJ2MFLPc2fbLHd07cU0zMLsWjnk6/LI135zR4EFlFhG9TlcpVy2NXRyT0cj28wTkB2sDv1evIDD4w08dHwfL042gNQgNUcmG3no+D4Ojzd4T1Tt91hX6Aq9wd1bW+lq3rxoBb7I96seKQiv64qUJH0z+lXW7ehcYevuDV1oXF4ePM+8LT3hGGsQkISskvzVuc088eoeTsdrPOEv/l5zOl7DE6/u4a/ObfYqO+QaBG943zVvS14ePI8MC/bu2AUhA63Uqjlf+4SzNYUKMX29pCprNV2liIQjdDe188Joiv95soHO8A3c3xLnwQ0z3Nk0R3PIztVyLzOLGtA7H+aP3t7OD0dbPAlI5aMkRdI1+MzZbo5P1/Glfb1sr82Au7xVoWAqG+DF6Tp+Ot7I85P1DGZq+Xc3pNnR3klNayPJ4WmM1XJ+UThbF+ewS0IRBbJfew7XVS5dDZuoCcY4PthD2rK44MS4MFfDV/s30hnOcm9znAc2zHBPyywdYctDX74ycnGh7w018/TpbvoSUTDUMij2CnB+ONJCz3yUz+3t40ObpgppYkHoLgylgvxiqoGfTTRyeLKewUwIXOlZl7J4Z7Kf+7puoqupg5NDE0ht+Ge6qID8ooppoQvjQubi0iyX+BZUV5+vNBhC0l3XRo20GJ4bBC09heVoYzAd5utXInx9sI2WkMX7m+Z4cMM097XE6Y6lkQbMWwafPbeFL/R1YLtyeeEXWI2iLxnh3564jv/QPcRndl6hNuiiXEFfIszzk/U8N97E0ek6JrNBULl7E96cghagJMNzg9TIvXSZjbytROFjl9lTVoz8/P0JukhqWhdYQB7yRRV1O1oTNIJsq2vl4+193L7/CD8ZDfHcRDNvxmtI2eYibyM0k9kg3xlq5TvDLdQFHd7fHOfjHeP845V2Do83LQll1d6SxlaSv76whRPxGv79ljH+aaiVF6fqmbfMJUAI7VmEFqAF0YDDjfUJHmyd4uGNF9jatpNLV1oIGAFc11mqu1gO+cX5lKKI88Jfpt+Kppr6fK01ISNIZ02UZuM0GxonuKUR/vSaIc4novx03DP547O1xK1AAfrmbJNnR1p4drQpJyBVnUuZo6TD440cnmjM9SNYQDm574b6oM0djfPc3zrDQ60zXFOTJmh6z+eaY3Q27CdkhEg6NkKIFXO+X1XEQpliUTCuMCNWivyV78nSWlEbitEUEkh3ZnESDErN3vokexuS/PH2YS6nQhyebOCn440cmapjPBvKUwYU9C+oeu2QN1ZO6G3hbI76ZrivZZat0SzSyPPm3Jyb6E7TEpbUhmMkMvO++XFdKf7jsz7Ix7Hp3zqhuj1ZsUCUpiAIHS/a/r9Urt0dy9BdO8rvbB1lJB3khal6Dk82cHymljNzNeurADyK2VOX4PbGee5rmeWuljgbw1ahJ+aWeoNCx2kOQywUywP3yjjfryqiOC1pFuY+dQHY11KrqbUmYASIGC7oTOVgTu6BN0YsfmPLBL+xZYKXJuq499h+bL2+0bqAVPzt/oscas11Dygn9JJXlrAJQSOA1spzoVbK+cVdAwpQrUtXwhV7OayiPt8QBkGpAWvlkTXXE8pN9Ql21qRAyfWTvpLsrElxU33CE7y7igietghI5YWmdTnO9w8z6KIKbL8vlWX7wFRTn6+XGgesNtAWCSgeaJ1dpxDn0rgPtM4SCai1j6t9KGUZzhclhbxFC+iF1j6LS+R1qc8XOMrGVhIIrCkW81jbNIbprpv8DdPlsbbptcWIRABbSWzX9uH8Mvsj/JCvKW3fUxCOLuinU8WeLMBybdIOIEJroAs42DDP9mjG81iqph/B9miGgw3zHv2s+hUibYPl2KUTqS7P+cXIJz+6k/eeLF7QiSr3ZAkgmU0xbYEW9atHnYaaoMv9rbN5u9er837ub52lJuiunn6E9wzTGU0ik8yFZFbJ+brIXS36vCwOLOkq92RJBPPZJJMZcGUjCLkmGvrAhmmkoaqWvzQUH9iwVvqRuLKJybQikUkulbmvgvOXy9vJ5fqnrWVPluVYjMyniev2NdPQnU1xtlZLQ0qwNZrhzqb42uhHhomrDQzFU1hOdtWcT7mf89dEumiLT3799Fr24YqcAi7NTjJqtUKgbfWmr6E+5HJvS5U0pAX3tsxSH3LXdA8E2hnJNHNpagLLsYr2pK0Q+VqXT2Brb9+Ybz53zftwESjlMhCf4EoqBsHuNWemHmubqoqGpKF4bMPU2jNkgW765yP0T43mSujXgPyS7WSFc6wsuV5XuQ9XgyElV2aHOTOjyBh7FsvIV0tD5xLRojY5YoV/lpplnE9G10g/Jim5m7fHHQamhryaUb1Kzs+rLBSFO/kWrzHL2mYV/XYEktlUnJNjY/R3bmNnsBMyl1eORAO+caWVz/R04eYimBFTEV5hdDStJBlX4mrJn/d0sTWa4cnNkysIO+Q9e3gL/ektnBwaZjYZ90oVyy3E/FruLMpfLDX982Ens6BgyAfpa9mHKwBHuZwcucCJ6bu4pu1WZLZ/Zet/CefnIvzJ2W4c5QlfAt+4sYc7W+eWR7OEI+P1fOTEbhQaRwn+5Mx2bqxPck1temXWIAQqdJDXLsd4a+BllFaYwqgQ2/GvARV+0QpdshDTxRVBVfdeWIgHXZoe4NjwDAPuDRDqXF7+ArKu5FNvb2coGc6lBiUf3TTBo+0zNJoOjcFl/pgOj22c5qMbJ7x4ktQMJsP88Zlusq5c3go1EOqk37qely9PcGl8YLE6btWcv1gXuwTwghaYFNQFLaUlq+29sIASy7Y53n+GlyZbcCP3gjSWVcAXL27iubFmLwWpJNtrU3xudx+GLNogXuGPKTWf29tHd20uqGcofjTSzBd7Ny2vAGniRu/j6EgDx3rfXvR+1sL5flRdHI4oCUUI1qf3AniT8bnxPp7rG+JM5iaI3VDeCgw4OlHHZy9sydV+CIKG4vN7eumssVY3kSrojFl8YU8fQUPlMmHw2fNbODpRV75kRQOxGzk9fz3PnRvg/GgvpjRKuhmX8/O9a4QP8kVh2+RKCzGt16/fjsDb83uk93V+PGAybT4CoU2lShAwnTZ56vQOEnbAU4ASPNU9yBObplc+eea/XHhi0xRPdQ16izmhSdgBPnV6OzNZ02/nIYQ6mZYf4NleONzzCo7rluZ0K/j5/j3mllmIgY/w16v3Qm4uGJ0f55kzJ3hutBOn5oNgxgorAQT82TvbODlT5+WBleSOlln+YueV6sLSGv5i1xXuaJ3NzQeKt2bq+fOeraXbocwanNjj/OhKO99+41XGZycwpKya88tGlRcoSPshfb367eQp4e3hd/jGmQv8Yup6dN2HQYQXIfCNgVb+oX+jJ3wtaAhafHlfL3UBt2oF1AVcvry3l4agtZjo/1r/Jr4x0LpERTKMrv8wh8f28X/fOMvpgR5vM/c6cH5+w5NCX3Shg4rwj/+sZ7+dha94/vwr/MOpAY7Pvw8aPghGiHPxIE+fWXI50fCXu/q5qSmxxvBx6XxwU1OCv9zVv9ix21GCp890cy4eBCME9R/i2NRtfO21Sxw+e2zRFa2W833XCEULMVmY5NeF9UHr2GNNInBchx/1HOXvT45xbO5uMjVP8mfnDzCcDHgupyv5aMc4v9c1sj7Cz1PC73WN8NGO8cXKt+FkgP944QDp2o/z8vSd/O0vh/jhySM4bt7+sGo5n/wW/v4xIRPtR1NXp6+mFBLLzvKdU4exnUM8tPNuNrRfT+f8SwxOj7G9PsUX9vZhSr2+Csi5pl/Y28cb8Rh9c2E2N7XT2n6Ibw7X8eO33uEHbx3BcrIYQpYiv8z+CVESsKSw6EeL0mGKlGDsfqztP7eFLUbSIfqSkaU+Z+vUS7m0o6zAcW3OTw4QN0PsbetiT2s3GpvPbn+Vm5vm11f4+fNB0KU76jBo3sXjO++iMVLLs+dO8dxrR7Ada3HS9T9HJZ/zhQ/nFxds+RxeoUGh2dFosSnmMJY0C0sTC01o/Xop+1mC67r8vOcYo5kpHui+jT/Ye5BHWh1IPw/Zfp+qsir3MwkguJVHdt5PovEWXp9z+MH5o7x97iym6yyPfL/YTj7nV0J+8cbHPHmYujQVdnV7rC36v4JgVvP2hbOMj4wxsuV6rB23cqhtJ111byKt18C6DAtbhMQaqxgMA0JduIGbuZS9nqN99fz03DkO97/J+PwUgYxnlZo1xHYqcn6xF5pffS4Wa9t854Cr0kvZ5+GEFoRtyfTUFM9MH+atoW0c697PbZ33cmPzQbprLlKrToNzBewJr12NruCaCkAYIMMQaAVzC/NiL33p7ZwYjPHKlXFeuvAzLo5dQitFUEiK+x2uK+drv1Kd/OSVLtyonX+41LvRYw2055pLbzfi+bFeLk1c4cULHezdtIN9G69jf8teumvTdMRmqZNjmGoSoWeBDOhcnEaEgDBaNODIZubcNobSDfRORTg1bnFqeIjTgxfonxzAdmwMaSClrAiOYs6nHOevEPn53mV+4NPUyoP4YtGvWGfOX2G/HYHAlAZKu1ycuEzvxGWefydGR8MmtjS20dXUwuaGPbRHDRrDgoipCeXyA1lXknYE0xnNWMJhYHaevqnLXJkaY3B6iEQmidYaQ0pMw1wSwtXm/FxySxTvK17wjpV2TUuLDIJISCqkKIzWvdt9NT1le4rQWpPMpOgZPkfP8HmCRgDTMKkN1VATihIwAphGALTGcW1sx2Y+k2Q+k8B2HGwni85l5wwh86VQGfnrzPnFTXANNOFc6bvSYtK0lIwrRCRiuEg0bt6EtK6cv4Z+O1IIRA6xrnJwXJt0Ns1YzmzRxYoWueiCWGozUKmM/Cpzvt8CVgqImF7DTcdlzHRdLitEe1gqb+tUXnHWr6KvZrneCwKxxJPCqCDYMufXLJfJugqcX/yzznXPjZpeOMRSYkwqLS47WhI1FAGplooTr3Yv5Qr1NWveh1tl3c6qYztlOL9ctFR7rSqJBhSu10V3VE5YgdOWKwibLu2hLEqJq8L5pV1Hqu+9oH1aCVdTt7Pa2M6ynF+w9vHCKxtrHMKmJuvARFKelP3zwSPjSSMbkprN0Wxp8kFfvV7KVfdeWEt9fjXx/ArIL29Rhd1nttRZhEzNxLycG5uL/FgmTja+MWkFepQQbI5kCQlVtsViNf3zV418vULkV1Orudp4fgXkl7Oo/NL0oKHYXG+jEMxkjBOJb7Welzz7bGoqa/5LRhu0hC22xtK4auUnk77H+RU4P/++FXQ1WLREXdKuZDRh/AyOOBLgwkzsmeE5IxEw4OameUJSLZ4W+h7nV8H5ecIPmoqDHRmCBgxOyUTvRPQHiznh2f/60qmeePTbaUw2RSyurU3hKq/h0nucXx3ne42rYFezxaZam5QrOT0R/FbymZ4zBTtkemaiX+ydDsRNA25unqcu6KJy2y7f4/zVc/7CcEpBbdjl5k0ZTAkXx8x4z3D48yUn6dkvD4yJQ1tqOmqd9zcFbOpNh975cO4ow6vUS3m5Hmur3Yf7Lsd2ynYYy42hchPvB3Yk2VpvM2sZ/PJK+K+nv3Xxm75nSU7s2PM6AfuuzXX25tagRVBqLiVCBfsCVs75lCBlWc4vSztl5hw/5C8T2ynL+awhtlMJ+do77PrubSn2tWWxteDFvtDxs2+2/CEjI1n/01Rf78sO7dt9IiTtj3TW2LG2oIXWgqFUaPFo73XtpbzKfjusBflXMbajy4Q/lBJIobmtM83BjjRCCI5dCU28dqHuSV462U/FA51fuTw2cWD7hYaQ+2hb1A51RLPUGC4DyRCOlnmldKI65K+q3w5lx11pPH9NOdxlLLUc54dMxX1dKQ5uymCacGY8GH/xYvS33R+9c4SVnKhtHRt8Z+7G7oshUz3QGnHDG8MWrWGb4VSQpGMUnbT0HueDRiuBVtAQcXlkR5I9G7IgBGcngjOv9EV+Z/47F77Las6Unz86dLZ/146ThtT3tNW4da1Bm67aDKCZyZpk3dzJRaWNJX6tOF9r0EoQCiiub8/wYHeSjjoHC8kvB0JDR3prfnPumfPPUr4mufzLfmXwYt91O3+OVnuaY+7WppBDVyzDlposjoK4ZWArgVty6HP59gX5aTmRh9LSPQkUZZMqI13g0w6gSMm6KNTur5zy95tfX6VzQcuQodnZbPHw9iQH2ixiIcWcZXC8P3zk2LnQJ90fnj/GCo42qPz6zQdiB3aM/+H2+szT2xus1ohwsF3BZNpkKBlkKBVkOBkg4xi4WqO0QKlynE/J4s1vItNFZ1GWaxBbkvLTfkAoPZZL+CnVb9zF5JC3U0fmtkt11Dh01Nl01jq0RF1MA1KupHfCGL8wEfr8Oydq/junTiVZ4dkSK3t96va91zcmP72rMf3hzjq7ISwVhtbYLmQcScrxzshKOZKMIxfXYbqoHY7/XKl9jxUvFJAuXHNUpLQiZRY1pSpXVKYX3eqlOUkCYdOL48dMRSTgpRUDhpdBTDuSoRkxfWY89N2zA9HP85OzZ1nl4R6regU/fcu1u2vT/6Y16j7eHLT3tYSd2lBAY+R6oBnCpxYS/DNmvg2KtD+16/LVeuVOvSh73cLbQvsey1iSQ0bganCUwNGCrAVTKTkZz8rjo0njFycnYj/gW2cvssbTVdb22vFUKPD4q7vaDeuOurB7ICLV7pChuqKGro+Ybq3MqynyPwqrHHKL62jKWM+yyF86LqRcgFWUqWDWBV2Ateu4cizjMpyyxVA8YwwlsuKtEcv8Gf/88SvwX9ZcTPn/ABCUB18sSWqZAAAAAElFTkSuQmCC", "font": "system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif", "bg": "radial-gradient(420px 360px at 50% 36%,#E1F3E7,#F4F8F4 72%)", "bgDark": "radial-gradient(420px 360px at 50% 36%,#0E3020,#06130C 72%)", "ink": "#0F2418", "mut": "#55675C", "a1": "#0AA34F", "a2": "#00843D", "acc": "#F5B800", "head": "#00843D", "deco": "<g transform=\"translate(30 64)\"><circle cx=\"14\" cy=\"14\" r=\"14\" fill=\"#fff\" stroke=\"#00843D\" stroke-width=\"2\"/><path d=\"M14 7l6 4-2 7h-8l-2-7z\" fill=\"#00843D\"/></g>", "lang": function () { return 'en'; }, "dark": function () { return false; }};
  var T = {"en": {"off": "Offline", "pill": "Offline · saved content available", "title": "You're offline", "try": "Try again", "auto": "Reconnects automatically", "cont": "Continue offline", "avail": "Available offline", "back": "Back online ✓", "msg": "Check your internet connection. The last scores, fixtures and tables you opened are still available.", "list": "Last scores · Fixtures · Tables"}};
  var inFrame = false; try { inFrame = window.parent !== window && !!window.parent.OFFL; } catch (e) {}
  function lang() { var l = 'en'; try { l = C.lang(); } catch (e) {} return T[l] ? l : 'en'; }
  function t(k) { var L = T[lang()]; return (L && L[k]) || T.en[k]; }
  function dark() { try { return C.dark(); } catch (e) { return false; } }
  var lastTap = 0, shown = false, wasOff = false, dismissedAt = 0, poll = 0, el = null, pill = null;

  function css() {
    if (document.getElementById('offl-css')) return;
    var s = document.createElement('style'); s.id = 'offl-css';
    s.textContent =
      '#offl{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px 28px calc(24px + env(safe-area-inset-bottom));font-family:' + C.font + ';background:' + C.bg + ';color:' + C.ink + ';opacity:0;transition:opacity .3s ease}' +
      '#offl.on{opacity:1}#offl.dk{background:' + C.bgDark + ';color:#E8F0EC}' +
      '#offl .o-top{position:absolute;top:calc(14px + env(safe-area-inset-top));left:18px;right:18px;display:flex;align-items:center;justify-content:space-between}' +
      '#offl .o-b{display:flex;gap:10px;align-items:center;font-weight:700;font-size:19px}#offl .o-b img{width:38px;height:38px;border-radius:11px}' +
      '#offl .o-pill,#offl-pill{font-size:12px;font-weight:700;padding:6px 12px;border-radius:99px;display:inline-flex;gap:6px;align-items:center;background:#FDECEC;color:#B42318}' +
      '#offl .o-pill i,#offl-pill i{width:8px;height:8px;border-radius:50%;background:currentColor;animation:offlP 1.4s ease-in-out infinite}' +
      '@keyframes offlP{50%{opacity:.25}}' +
      '#offl svg.o-ill{width:min(62vw,250px);height:auto}' +
      '#offl .o-w{animation:offlW 2.2s ease-in-out infinite}#offl .o-w2{animation-delay:.35s}' +
      '@keyframes offlW{0%,100%{opacity:.35}50%{opacity:1}}' +
      '#offl .o-sw{transform-origin:14px 0;animation:offlS 3.2s ease-in-out infinite}@keyframes offlS{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}' +
      '#offl h2{font-family:Lora,Georgia,"Times New Roman",serif;font-size:28px;margin:14px 0 0;font-weight:700;color:inherit}' +
      '#offl p{margin:10px auto 0;font-size:15px;line-height:1.55;max-width:30ch;color:' + C.mut + '}#offl.dk p{color:#BFD3C8}' +
      '#offl .o-try{margin-top:24px;width:100%;max-width:300px;height:52px;border-radius:16px;border:0;color:#fff;font:inherit;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer;background:linear-gradient(135deg,' + C.a1 + ',' + C.a2 + ');box-shadow:0 12px 24px -12px ' + C.a2 + '}' +
      '#offl .o-try.busy span{display:inline-block;animation:offlR .8s linear infinite}@keyframes offlR{to{transform:rotate(360deg)}}' +
      '#offl .o-auto{margin-top:12px;font-size:12.5px;display:flex;align-items:center;gap:8px;color:' + C.mut + '}#offl.dk .o-auto{color:#BFD3C8}#offl .o-auto i{width:8px;height:8px;border-radius:50%;background:' + C.acc + '}' +
      '#offl .o-cont{margin-top:14px;background:none;border:0;font:inherit;font-size:14px;font-weight:600;color:' + C.a2 + ';text-decoration:underline;cursor:pointer}#offl.dk .o-cont{color:' + C.a1 + '}' +
      '#offl .o-saved{position:absolute;left:18px;right:18px;bottom:calc(20px + env(safe-area-inset-bottom));max-width:480px;margin:0 auto;border-radius:18px;padding:14px 16px;display:flex;gap:12px;align-items:center;text-align:start;font-size:13px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.08);color:' + C.mut + '}' +
      '#offl.dk .o-saved{background:rgba(255,255,255,.06);box-shadow:none;color:#BFD3C8}#offl .o-saved b{display:block;font-size:14px;color:' + C.ink + '}#offl.dk .o-saved b{color:#E8F0EC}' +
      '#offl .o-shake{animation:offlK .4s}@keyframes offlK{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}' +
      '@media (max-height:640px){#offl .o-saved{display:none}#offl svg.o-ill{width:170px}}' +
      '#offl-pill{position:fixed;left:50%;top:calc(70px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147482999;box-shadow:0 6px 18px rgba(0,0,0,.15);font-family:' + C.font + ';pointer-events:none}' +
      '#offl-toast{position:fixed;left:50%;bottom:calc(90px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483001;background:' + C.a2 + ';color:#fff;font:600 14px ' + C.font + ';padding:12px 18px;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.25);transition:opacity .3s}' +
      (C.extraCss || '');
    document.head.appendChild(s);
  }

  function ill() {
    var w = dark() ? '#2B3B35' : '#CBD5D0';
    return '<svg class="o-ill" viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="104" fill="' + (dark() ? 'rgba(255,255,255,.05)' : '#fff') + '" stroke="' + C.acc + '" stroke-opacity=".45" stroke-width="2" stroke-dasharray="4 7"/>' +
      '<g transform="translate(70 40)"><rect width="100" height="168" rx="18" fill="#0E1714"/><rect x="6" y="8" width="88" height="152" rx="13" fill="' + (dark() ? '#16231E' : '#F3F7F5') + '"/><rect x="6" y="8" width="88" height="40" rx="13" fill="' + C.head + '"/><rect x="6" y="34" width="88" height="14" fill="' + C.head + '"/>' +
      '<image href="' + C.logo + '" x="16" y="16" width="22" height="22"/><rect x="44" y="22" width="40" height="6" rx="3" fill="#fff" opacity=".7"/>' +
      '<g transform="translate(50 104)" fill="none" stroke-linecap="round" stroke-width="6"><path class="o-w" d="M-30 -10a42 42 0 0 1 60 0" stroke="' + w + '"/><path class="o-w o-w2" d="M-19 1a27 27 0 0 1 38 0" stroke="' + w + '"/><circle cx="0" cy="14" r="5" fill="' + w + '" stroke="none"/><line x1="-26" y1="-24" x2="26" y2="28" stroke="' + C.acc + '"/></g>' +
      '<rect x="22" y="138" width="56" height="8" rx="4" fill="' + (dark() ? '#24332D' : '#DDE6E2') + '"/></g>' + C.deco + '</svg>';
  }

  function build() {
    css();
    el = document.createElement('div'); el.id = 'offl'; el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-live', 'polite');
    el.setAttribute('data-noi18n', ''); el.className = 'notranslate' + (dark() ? ' dk' : '');
    var rtl = lang() === 'ar' || lang() === 'ur'; el.dir = rtl ? 'rtl' : 'ltr';
    el.innerHTML = '<div class="o-top"><div class="o-b"><img src="' + C.logo + '" alt="">' + C.name + '</div><span class="o-pill"><i></i>' + t('off') + '</span></div>' +
      ill() + '<h2>' + t('title') + '</h2><p>' + t('msg') + '</p>' +
      '<button type="button" class="o-try"><span>↻</span>' + t('try') + '</button>' +
      '<div class="o-auto"><i></i>' + t('auto') + '</div>' +
      '<button type="button" class="o-cont">' + t('cont') + '</button>' +
      '<div class="o-saved"><span style="font-size:22px">📥</span><div><b>' + t('avail') + '</b>' + t('list') + '</div></div>';
    document.body.appendChild(el);
    el.querySelector('.o-try').onclick = function () { check(true); };
    el.querySelector('.o-cont').onclick = function () { dismissedAt = Date.now(); hide(); };
    requestAnimationFrame(function () { el.classList.add('on'); });
  }

  function show() {
    if (inFrame) { try { window.parent.OFFL.show(); } catch (e) {} return; }
    if (shown || Date.now() - dismissedAt < 30000) return;
    shown = true; build();
    clearInterval(poll); poll = setInterval(function () { check(false); }, 5000);
  }
  function hide() {
    if (!el) return; clearInterval(poll); shown = false;
    var e = el; el = null; e.classList.remove('on'); setTimeout(function () { e.remove(); }, 320);
  }
  function toast(msg) {
    css(); var d = document.createElement('div'); d.id = 'offl-toast'; d.setAttribute('data-noi18n', ''); d.className = 'notranslate'; d.textContent = msg;
    var old = document.getElementById('offl-toast'); if (old) old.remove();
    document.body.appendChild(d); setTimeout(function () { d.style.opacity = '0'; setTimeout(function () { d.remove(); }, 320); }, 2400);
  }
  function probe() {
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 5000);
    return realFetch(location.origin + '/__online?' + Date.now(), { method: 'HEAD', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function () { clearTimeout(to); return true; }, function () { clearTimeout(to); return false; });
  }
  function check(byUser) {
    var b = el && el.querySelector('.o-try'); if (byUser && b) b.classList.add('busy');
    probe().then(function (ok) {
      if (b) b.classList.remove('busy');
      if (ok) { online(); }
      else if (byUser && el) { var h = el.querySelector('h2'); h.classList.remove('o-shake'); void h.offsetWidth; h.classList.add('o-shake'); }
    });
  }
  function setPill(on) {
    if (inFrame) return;
    if (on && !pill) { css(); pill = document.createElement('div'); pill.id = 'offl-pill'; pill.setAttribute('data-noi18n', ''); pill.className = 'notranslate'; pill.innerHTML = '<i></i>' + t('off'); pill.title = t('pill'); document.body.appendChild(pill); }
    if (!on && pill) { pill.remove(); pill = null; }
  }
  function online() {
    setPill(false); var was = shown || wasOff; hide(); wasOff = false; dismissedAt = 0;
    if (was && !inFrame) toast(t('back'));
  }
  function offline() { wasOff = true; setPill(true); }

  // a failed request soon after a tap means the user asked for something that needs the internet
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  document.addEventListener('pointerdown', function () { lastTap = Date.now(); }, true);
  document.addEventListener('click', function () { lastTap = Date.now(); }, true);
  if (realFetch) {
    window.fetch = function () {
      var p = realFetch.apply(window, arguments);
      p.catch(function (err) {
        if (err && err.name === 'AbortError') return;
        if (Date.now() - lastTap > 4000) return;
        if (navigator.onLine === false) { offline(); show(); return; }
        probe().then(function (ok) { if (!ok) { offline(); show(); } });
      });
      return p;
    };
  }
  window.addEventListener('offline', offline);
  window.addEventListener('online', function () { check(false); });
  function init() { if (navigator.onLine === false) offline(); }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);

  window.OFFL = { show: show, hide: hide, check: function () { check(true); } };
})();
