import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import {
  Menu, X, ChevronRight, ChevronLeft, Upload, CheckCircle2, Search,
  Filter, Download, Eye, LogOut, Users, TrendingUp, Clock, Star,
  MapPin, Smartphone, Award, Briefcase, ArrowRight, QrCode, Link2,
  Copy, Check, FileText, Calendar, ChevronDown, LayoutDashboard,
  UserCheck, Building2, Percent,
} from "lucide-react";

const LOGO_SRC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAfQAAAGdCAMAAADT83EqAAAAwFBMVEUCIpoGKpMHMZcGKpMHYKkI9vgBfHwAMXcWlbECptoKS58MVaMNVaMPjrUKjbcDjroAffwnosgTmsQbncVl9PNYprH///8A/wBSoM067rpubm5sea+qqqqn/+4A/39YzrD//wD//38AAD8Av39/f/+qVVX/AAD/f3//f///qqoAAAAGKpMAptoBmssAAP8AAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABhP6UyAAAAMHRSTlMRYuekEAQCBBn0n2DcW53lAhyfYQcHAQEKBgIFAwUCCgECBAQCAwECAgMA/v78AQKKUrb/AAAm5klEQVR42u2dibajLLaAiSIOiRnOUFU93b7zQE7w/d/ughoFBETNAAprda/6qxIxfu7NntgAvNnxG8N4n23xl4PtQkfVPioSTAL0TY3iWlwC9E0JOtxH1wjiJEDfDnNMmTPoKEDflHKnowjqfUsjixj0aL9B6luFXhFYQ78e4PaobxY6LhroVNRRgL4RM64VdLaqB/W+iUFwVlzv0JMAfSNjH117SScB+nb8tWZRh3SBD9C3Bf1awAB9G046B53a7+cAfQO2e7+kU+jF1lz1TUInf+EEfYOu+hahw95JvxvwVYC+/hVdhB59hTV95aOSBZ16bQQF6CuHXsjQN7aob1G9/5GYby7Vtj3oaKDdmdcW1vSV2+77AXSm4KsAfbUjwfBwvSpEPUBf7SBCBDZA365y31qB5NagpzhWMd9WLfT2oKslfVOu+saga5Z0Rj0jJEDfjJPeiXqQ9JUKOtYI+qaictuCjsg+0kHfkAG/MeiDXAuv4DezbXlT0IkyGrc9r21T0CuToG+oQBJsStAzg6DTRT3biH7fEnREYGSCvplU25agn/H+ahwxDOp9U2ZcK+owQF8XdFhEZujXAH11yh2OMd/KtuXtQK/GVvTthGI3pN5/FaPQN2K/bwY6wck49Os22oZuBvqYk74l+30z0HXFccMAPAnQ1+Ok2zC/RsW/BElfj6QXVtA34bWBrQj63o45awYeoK9lFHbMr4cNFEgG6BushQ7QB/odViRAX4ftfrjaizoM0Ddlx9VZ9SDpKxjI0knfSgAebELOk8N1wiiCIef/qKYo9y10GNuGpBfToK+9AH4Ta/pXfJ0EvUgCdM/H+Z5UjaIoiPpGoLdJ1aiAcEIAngToHo97O6mIhVwsqa88FrsBSW97T0QQIWQbjV13VG710LuG/myhRtalFAG63yt6EXGFUF92or7uvYwbkPSYy6PYxmnWvaivHnp1ie/7GJIJUfjiL0G9e2y7t6cn18wNLcWuG+r7v3bo5O6kJ41lVlku6qtuBr4e6MrQKSH7u5PetBZJ8S5E5cBaiCcaQW9sd2qNN+NsHZ8pAnS3dTgjfilVpntrtxWDWM14Ac16a6HXAD3DsCw/8lOGk4GT3sg19cBI/x4cbPX7OUB3V69n5elGRykr5G6nKr9DzbqkYr/a+Izn0Jlo//fl43Y7nfLjQNLvUh3tuX8427rqB7jWbQ9+Qz9TIS8/bj8/t/x0LAfh8rtQd2ZcI/5ZZJt1qQJ016T8TJkfqWL/odCPZXkZmu6N0SbFVIltqm21Xpu/0BkPptjr8ZHhgRXXVbtLe86rCVl1GKC7JOYJ1eyfOZPyn5p5oljvW7gHsaeI9XaXAN0xzY5RSTX7z0+eU+jUWVPRubSm+156IarKUtTXWjXlJXTCQjHMS6uh3/JSvfZeCvXSjGxNubUu6j5CT+ha3ij2RrmXmihKZ8bJauCcFNGW7XfgI/Ps+NMo9pr58V8RUX6sK4hEAxtwb+uq4yRAd0K1Z8dGsecN80wNBt2TqsN12bqUIipgQgL0dxNHTcy11+3HTBe3gZGuRxjB/7R11Vep4D2TdFSHY3565tRwVy/oqG0npewBOaHvUFDvbx6/zwLznAk6TDTKfZhU5amjYsO1ch5BR0l2Op443d5AV6/opO35rAmwQFtRD9Dfa7QjXAddf7hxO5W6nPevwuRqW0flVtkM3Cf1Xg6Yf2Q6i49kkbF+fUIBfID+PjlvHDUe+S3XWXGd+tbvVCGZtaifA/T3jAxTT+0ekOndNY0XTQgsRkNqha3Tlgbob3LVWBaV2W4CdKT157ukKloInV2jCtDfodxxmf/Ig0L/1r0id3/NlCaz7SG5vlXdD+gkO/2Iup35ayddpgX1/tpZrzus4zPBkHvHOA8XdJZSPepKHGArxcXZpJhtC+CjbG0JVh+gJ3hguTPoH5kuBdZBN6/G9gU0AfrrB+Tj7d34xBov/Xe/U9W0Gtsc1HbvUJAE6C+PyqiY3y66BfueVB3JkNmd39RcKEB/8YKeZKfbbWi65zr5ux+TPrbF3HqD0+pise5DT/BxyJz5a/82YpfHowfrfW00q+48dIRLhW5n0LXmVdPzOSrGSMEJXluA/n7mBuh3QbdoC4ZgHKA76q1JYZkuMqOxrtr2vxZnKVqLerQu+91x6HAYlrlD19ZDXiL7nGhmnXU5B+gvjMUprDgGvRwx44rM4tAlZL9teU32u+tr+t8/FNCp5Osdtq/Cfh8a9e7iDe51cRt6QrJcYcUZYrBVn1RNbKBfYtsC+BWJutvQCT7+aKD/TQmhq32L/xD8QElf1w5Wp6EnGJ6GVlwN/VMtyFxnISt1jDbpqjsNHUFquyug/+S6bAu0KZmZY8ldoxVtW3YZOsKqqPsdurrcvWknFRXIkpD1Xpc1mXIuQ8/wp5q5FnrS5loO1oQIsa2lKIL1/hoz7uNnGvQ+qQrt1Yn1tuXV9IV2GHqCvz9+fjTWu3pNbyufDxf7DnCJdVZ9PUd8OAwd4UuusuL00Lto3JRpoG1Z7Hqicm5D/5kEnQpt46QXv6dB31qHMV+hf8DE5KRXT5D062qyLg5DZ8mWHz10Vee4YsaelAnxmbUc4eQt9GHsvauN2/+eZmbb9ppix/kF6M+23o8/Wuh5pugZ1djhU/sIWO9VX80GJ4ehZ1rorFyqHAC4N/qdvDcBbq3DmLvQWRBWB11dOdM2C5zsWSFiu6of1hGL9RN63XhEev5Q1dzdUr9fouuWyqa8hT6ohoXNkj6vRt3WayswDtCfa7yPQE8UHtusYOmEtnK/A/Sne2wm6N/S2l2jm9U3orLOqgdJf7bxboY+cNqo6xXNPS0TFluqivUVeu20yUYV3BdwFpPEugN8sYYjnHxV73ToOoTOGdWmsi6+Qs/zH8XGJjQXCLJtUEBFHQXob7LeTTubZgxiXyC5AlfdVz9d47XNh27ZQJIZ8CRAf9r4nR1HoH/8ediqXtm76r+Cen+mfjdDN7WdmaFYoHWC1fusi9v59BHojzTg4YRzGVGA/kzzPTdAz+sNy48DMKHtUBWgP1HSTdBbA/5RCt7+CNbpebwA3d58v5ihNxH4R5UwEWIr6t43m3K6XOpiRt4ev/igVZ3c6yrX77U5vWv1fz80e9lE6o8iYA+dBOjPE/VyFLqhAfjk8S9B0t0w30egs1O68stjNPyEveqeNwN3HPppVNJZYO7ymGWdWBfA75MA/WnQMwvoTMNn5BHY7QvgPe9Q4PSansDjbSwox0I0eYkvD3LVrZ22JEB/zmD9Isdc9bw+fBM/RPKsO8B7vu3B8T5ycCzn0p6tXGb4AW7UpAJ4FKA/y2nLcptF/XY6lQ+Z8Je11/arCtCfNb51bWck6rfT8Zgttqnts+rRxWNRdxw60jaYGso62/OyVMWTTVRNOQ49s/TamKyzKM3yVd1av19IgP4sUade2y3PLal/Li2VRFMKJEmA/ixTbn+yMODv5I8wgcuwW2ddIn83uzh/cE+iOcRF5bDXOTe8SNjtD/PxeNuD+9CTzFbO2zPVF6n4Sfo9DdDfbMB3gfgjxGi2ZU2sD2u7+huf8QG6rhe0KVBD5k9n3Yvk4mvVlAdnrSZTqbNk67/Nx54c1p518eGA3fM06q0Zj+FM7LZZddYXmgTozxpQedzqiBn/Z7ZimVAVCwP0py3riNVN5ZOs+NuxzOYt7Yn9tjZPE6x+QLeqmxqY8acS4iyZAT1buasO/LjN7898KvU68/Z/cyar7APwX0G9P3Nc8tsM7B+f2fQIXYUtD2vzte+QL9Anhmj4sng0NVZjL+mRn+e6eCPpdbptGvDGjD8ds8kvmK0ld/VzVxvw51b/Xs6R9SbjOm0/hH0HST8LJP2BThfP4ywNX/ecQ/ic2St568Pa/Cyg8UjSEclmUM/rGulb+V/TokHWCVYfRR14dbd/K+fJOlXxx7LMMttmJZMSrChAf64Jj+Zr+BPLvsGzFSKCL9Ydxn6TAP2pI8HZTFmvk2+1HW8n7MmaO8D7BZ0Ro9RvP/lMJf9Z2gVrkimLOgnQn0zdumZOp+SpuGej9fGTFvUqQH/6wv5d5rNUfBOrsVTyyWVCgWQSoD9/ZB91pjX/mavkWfEkGTHlfhWrPZjRR+gZnmvN9cWTGcvSjyj4Q7RSBe+lpCN8+chv88C3Sv5U/g82SzuxPuMjQH+VEZ8dT/PFnX6zyboiI3VLYQ/QXyTrZwxnVNPIWVfqbp31VhgBTNgjC1c9QH+VisfZTDNeyroabO8zxvv9qJL3ru2Qt9AxK1/I8okFk6Ko/9xypuSRQdipjv816rz5doSTv9Br87tcpuHbCnmc6POjELI6SbOS903UfYZex+I/brfZBl2TdWVdiowqJYmjndGk860ZuN/Q2aD23CKvnRnyH4ZuBqzlFKt1Pqwnweo79Iyg8nharuTLbwyzTLkyV3h3BQjvDyZR98qA91/S6bLbmvH5TB2f153o/lV3+QqDK8AphgbscVDvL3femh2Os834pptBWZbKpmQM+g4DqgUuWu8tynyqhV6DpCfJ4mh8W2WhKa0BANClnVT6WI1fG5zWAL2xtj7zhQbdeFMygn9DTazGq70uK4Fe23RNNH6Rks8/y1Jx1lvVUadDGauJigD9iSKt1fGLo/F5V1pTL+3KQB2BBMaR5wGaFUk6S70tjdU0pTXfrVOgmehLpeJ9WtU9g472hf78Q3a8w59jQ32hks9ggjOoVTZf+0GALkB/mnMGI1adBHUH15OMrewPiNWcMqY2dKJ+rhSZ9uIXCdCfMOrjNqJ9ZljbCYNVLlfydGGnbvsvvWkBoWTQHfwplfMJOmkac0cF3OmtpvoIn+x4W+q/HY8n04lvZGDGe2TJ+QT93D7mKIoOhsoHhNjZL6fTYq+dZV3PusoaAqtMtOeKCw7Qn7Kid24xNLV7Seh6nJWL3PaaevlXjA3pt0ww4/1JtXkEXTxrg2Ife8b1+QBLzPgfFpA37kUWovEHXxS8T00JxE2F0c7QhZmcz+iMy3x5QJ7FarRbXSFLvUWcAR8k/dHQYbuiF2zE8W5MrhJ8+fxYYMZ3jWaNzgIXjQ/QHw9936ycbQzkt9W3vpcH5H/yj+y3rlSaZVS/7tSLJEB/ihlH3WH7yFeCqNd+XGTG5/dYjW4/DIHdVhgKnQToDxz3NjARJNUk/YD/li3Iuub3CvmLySFrAzW+2O++QCcExvcYyLRyNKZy2+LJJUqeVcjr9r7VG6Ca/GpQ74/112ZvDKZ2fHY8LrLk6zq6kq7gWhW/ZzU1cYD+2FEs2xecLa+Qz7M6LKiJFoJdHAXoT/HXZrZ9YMUw38sD8h8lxDoznqp4AAL0h9rujalEPeG59nGbdX1ANwM19sqfA7t8kfTGK1rU9KHLui4KyJ9KrRlPUBWgP95JX5a+TNiavLxCPqdmvL8nKvsDneAiekTTNnSGSbncjD9iXw/n8gh6dU+qxo+oTskurR2fz4vVNKc3B+jPd9Jb6A8oPqTrw1/LhQF5asafExSgP1e7xw+sOGVLe7ksVtNE40k4VfmZzC/Rw/cOddugZsl7c3pzkPTnjXMfmXmUT8RUc3laouTZVpgyQyhAf46gk/Z064f240QIwkUB+dpnxyQc0fWk8bTE5ZKAfL3L9TOo96cGZh5fWM5SZgsr5OnSnoTjPB4/ukN04sszLr6gQr45vRn7d4iLT9Cf0MwnIVmZtRVVky26piOZoTFVgD5fvRfPg35f2+cH5G+3j8w3WQfuM28Ptn5SAVoCzyhZUiFfb3YMzQMf67Ch1nZ/ZlfGBP+5d5CfLu+1rCcB+gOZ4/84vOCow2ar68xtUNR1K706fdN16FXvpD810p0w/22+kj95JevOSzosXtXdIyH4cpm3Dape11GA/mB/7SVb/uuDA+YF5JnDHrpLPUi7/2db7h59vWK6Nus6b3trFjpRPMiMaw8yf1lvPlb9Ni8gz9IvoSnBQ/RtH3d/VaUptejmBeTZZohzgP4ASb+bca9MXGdUxR+n73Wl/vofP2x44Iugv7o0CbY95PNpObcg6cuffNtwJH5Hj+VycjEV9dwuiATojxH0N5yWkSTf02M1t9unD8u6y9DhfXvy9U2b/S+fUw06ZsyhAH2JGfd7f31B3N0Uq5luxvvgrjsMnZB7D7F39WKESVZOOsc3p8Zf6f6q7jD0fkl/57HFdefJKbU0J+i83+b0mt5F4962lYSc2SYoa1nPm8BcFqDPN+MiF9rnZ/XpzdMSbkmAPm+c0SsTbCZpb6Lx047sDdDnrej39r/F+9+/tnJygqyTAH3WKDon/e1dPTJ2UvsEW85xt81h6HELHTpweG2CMxaosRD23IMkq6vQ+47+kRNnG2Z1oMZOw7MqmnOAvmBJj4ovJ3aGImzdWbjpFh6gzxd0h45L+PunbUyWinoSoE/2ku6H4jh0HP3ZXsM7bsq5Cb3qV/Q9caYjH0qohreMwB8D9Bkren/amTsjwRebKE3e1MYmAfpM6IVj95XlNsu64wXRjq7pWexOZIYfrInBzbKEJkCf76Qj92TdxoD/+A5r+kR52jsVmRGjNHaZVpe3L7sInfTMC/eU5BlaBGny/OfiblTOQeioOQWnicy410E9qZf1kdJo+q9ZgD5LuV8L7GLbfHS0gO7yLlYnocfdik6cPCsh+7DItR2Dnz5L0g9uFiMg/HmzgB6s9ynP9L6Z6Vp8OVmAkuA/YyGanBXAkyRAn+6kv7ci0uRe1LbcSCmFu+F34N4D7Wz3yNVD6BGrmRuz5Vh9ZBKgW40q6Y4jj5ytL0zYltYx6Cdn62eAc0IEO+Z77Oo5ZwkeT7I6vOvBNeick+5eCJan/jkO/QiDereU9HtS1XHolzEDvj6iMwnQLcw4cunMuMLtzUFjEXiH9ze5Bl3Q7shr6KfjOUC389fuzNlpiw4PYgE9GHKWZlzB2e4u7wM8j8ZnGHQYoE8JzDDoLu8SaZy2AP2hK7rTtntLPUB/yMjuqRa6pLvewyNBHwH68lFxgn4tsOP9ehI8Dj0YclNWdA+gI/wZJH35U0ScoEfQ2cC7LfRjlgxe6wBdVu6CoDvfWtcIPVd1ESRB0gfQf++vvKAjz6EryqUgDNDl0ZvukfMrOgvPjEBPEsnwK9nR2wG6qN37Ff3qdjjOAnr+I5VAU7/+cDgGSZdM917QWXMh5Lmk36QdLohCvx7+4YSoOyPphDPdnQ/HjUKn2KW8KsQlhf7lRN7NEehIUO7+Q7/9fPxVXtKP0TVyY9uLI9ArzJnuFDrwHbp8xANb0qN6+wYK0LsVPbquSNIVnSjg8dCcDZ0E6Hftvhe0e7E26K2gXyMnRB04IugHXtB9YG4Mzgzq4xAz4+r32QVX3RFJLwRB98BLN0HPh91hO+jX4h/vN+BdgH4WlTvboYy8hp7/HKXdiz30gwMdiFyAnmI+LlNvZ/Jg6PPpeT5oE1p10Kkp93YFD1wQGdF0d6x3nJZ5lmvX9MGhq+Qf3QJ2KLMAXbbiPIF+rvcw6iIzUlEnwklf8Xl4+x4I8H45Fxd0byQ90VbDKg7fzI79ix0df21d0qEKOvFA0DNd60jqr/2RfkFW8srs8PVmW+7d0AmEhY/QE6w7t2u4hw21kZkO+ufGoQ+suDqZ7jx0gn9p+kErzmrq/bV+VUcbhj604vyAruk1lNfQZTuN2nzii/3uYor3Qj+ToZz7AZ1cdP2FbqXcVQqxrKpLog7eK+dSWMbJdt8TIjP1+VxyfyGE/ymbLdHxrRv13gs92UdeQm8iMyqH7fYxDLh9HwdL2HtLaN4JHeFCxdx96ITtTldCv+Wy4k4EH71f1b/RJqGnWCnnHkBPdE46O4ZPThyg8qD4jYd3Fk69DzpUGe6+rOnqNhTUcodILo3LlOrsrbbc26ATLXMPJP1bCV3VWihJ1NDfKurgfcyjqxa62y6b5oxlZTupBJcH9Q+ltly2NUlXOmteQCfqdpE1czRc/TXMr4fPXxuTdAL3kafQE/VJu2rm5M9B+zsPx3dVxr4FOqk0zpoHqVWS/NEwV2zFynB50P/OQ5G858Dot0CHhgXddehnfFGcrayUc6oUvgzM32fBg/cwP5igu1wYSa3xD7WvNgyxIWVcRlDw76n6fT10AkaYsxLo1N0VXVUwo2wDy7w1I/Pr4fCeKvi3SLqZ+fUaQ1ctOYTh4EyH2y0vVRWuyLigt9TfouDBy+UcwmiEOWtE4agVd64t95wvca+3MCnSJ3UXgusY9bdY8C+GDsfF3OUNjIh1hJWtOBZvJ0rP7jD+S98SmHstdKKJRCtcdRc3NiXyQdrUjr99KA9VpQv60er1fgf1l0Kv8N4Ked1RzL02oeiv0oHKjPkRK6FZLOjvk/UXQifQmjk14KF7xykPDtG+nU7HjGRK5tnB9rceXn7+8kslHVq+/E42kkukNAs14MosUxsfSJtmcULDvwx6hWFh/RxqBV+5pOATxBW6553RjpWrEJwg5y31M1kfdAj4tt52Ct6hvpoYIVm3U+ccn8+IKNeB7ynMm3X9lTbMS6CzJzNNzmvq7kg61b61bs8bGb/d8o/Pi+6dRHbOmiTrv6gygdl6oNOnsN9PfPfrEM03dAZ5nVnLW+jsxDWdaCbnKet5T51eMoPntUCnmpE655Mfgwsx+KTxuHEmhGRuR6qMqWZX+Oa1UssOc34spQ6z7NcqoKM5mv3qyGmrlwbs5YMlU2/NoHr9wsw6pVNH/UxYHg6zfuvheDyWmf/QCaI2+34u8lbW34gdnqmyzj7zLhRDnTSI9TYX/Ud4PMx9ww8HKu3kFeezPlvS4QLkrQ3/PkFnyRDYrObMXD8yvY5Rojbgqq9dVGazmd99N/rqZF5DvyxE3oTm3ibnZVlmdDmvt6dStc4W3AQRrYeSRVcqrPN+cNxVS14uZekt9ArvoihaypxSf9NpLoTKODPW64W8MdexqaKNsP3Is39vxCn509Fb6BDHD0D+viN86q1LtUt+Op1Y7OScjHyeemrLf3EUHW7+Qk+oCbfbFUUR75aN/Xs29TLodBwvlwtdZBNk8fnj4VAUh8Xj+Yd+OHaUtksjY2PKF77/knwlbFySOeNyqf/vkiFvJZ2u6hBWhJCqAnDmAGlVpW+OymUInc+WusGXESTdFEtMpoFsJBaxMVnOUTuSJAnQwwjQwwjQwwjQwwjQwwjQwwjQA/QwAvQwAvQwAvQwAvQwAvQwAvQwAvQwAvQwAvQwAvQwAvQwAvQwAvQwAvQwAvQwAvQAPYwAPYwAPYwAPYwAPYwAPYwAPYwAPYwAPYwAPYz3QK9gCkAKK7m9Ef3bwRAaeLYfEBvEkPaTFb5/Z9hAJu0+036F/QW9g+6OgHak/TzSlwyDqH4KN8+wBTEcuUPx+ckPpn8G6ocI1J2kxmeBmlksriJAr5R/NIzqwR3e+JfN+tJkwm2TpTdsnAzMUqAETJsltZ1FexUgiV3Tuw1IlwPKDm/sU/cP3v+On7P7Guj+eTe4s+5iTfO0/iv1fVaaqcWLgf62zR3YKs1P4ecBY3domKx9flRdEPnRAe1TFN91+SelinernQXd/4l/0kTFjWqASg29qnZNz8K6WSmnKeg1r8pWiFEM2ou1H4gi/ufiXfOtaIfj9k9X8a7oR67dZ6iiA3H9oaj5C8I+EEf61ppssvZLV+5LhrWMfTYa/oz+Xtkl+DUoJWB4h5rJQH2N9p+qVip33Ryqn8L+Jt5Jgjh5Fv5JpxZX6aGj+/3db7LioetGO+/9AxEQoHcf6i4QE/6REhJ3XyQVSYWnwi4FhJuSnxj7RFUJz3Jn0HlVR1Zux4u5uSNhla1wf4d0LsNkFYiHzyXtfjklG2vbAQOBOkknzsI/ac7QicSrKJaFAdkenwk6fWCpBfT+BwNu8qq/MJWvVALMXrtR6EC6N4qM6Jlrf0MF+3/cqe8wZqcP6SeD0tVB/WhT5TNQ/ZKeunwlfhagnEUFXb5KzK0hQHc57gUzQmfUySh0wj07oBAj9opV8lOhT2IUejr8EtAxB/qfUFVUMLr/IioA9G5Mk/Xf719Za+j0p/RMFLNU+ll00E1XAf3Pi+UnYSXpzdsxqt55vJVKjMBwlh2TLTN0eolI964OoMcG6PxLD7oTEQl/h8zp0k42eKWiFE+AfuVWU8UssCMpz0K06l3xNGXoZPD0ev0+Aj0CxAK6QtShIOhwwLdWqCZDDgyfwjXSuG0GQa/tF+ENREP1V6si/WTDG6nXMWvo/fszvFLcvYTDFaoWIQV05dOUoXPCGolWgvi+94O/33HogqjfnXJBjPpXgDOd6BMYTNj9xQ5wc0QKNSaEWLinEEujNm2hQhnxOr/iCA4nGz7knRY6N3PErbmVrJeHs6TqWZTQ5afJGWk99Ps/7nbyC88JMu869BSsoANZz/BiRFJO1XRXFr2V+9+KMTPFl1I19MFbp1UFd6FIeesOGifroe9ibnlUQge8/zVccyvFLFCG3s+ilHTSrxHDq3CGXPchIL8avPYGaR+u5J6ihXrnfR9pSnFNjbk/pVwYtntmfRi2BxWRnWJ1FHzfXoOlijCsStSph3a/fIXNk3HQdxxbNXR+Yum14mfBg1nSwSyR2pDrr8I/TSBCh7wwx9Iyw0Hnnicg3GMchz6QGsFJApxW469GFDYtN0XK/6KhGlPLMagqO1GXtJNxMg464Ex7jaT31ngqvOEiVzKYJVXNUimgc0+TDJ8mUPjUO0nLqaELP2gcOn0uXfgjJYJmpv4KJv0rBDjV1BsfSugV96Zgo37noesi9JUk6tKKYJyMg37/XTsL6Cza0kkbqePlhPudsmZO1bMMoAtPk5NNKKn3/kM8QRN0yKkQC+hAlOzBfwLujR8uQ0rolXCrA1tkKvSUl2zA26/sP7nJ0uFkPHRuUR+HTu5Pvnl0/E8ig1lS9SwD6Nx6y91ZLEIXp+otiebuNNCradA5/zMmlRDfJPJ974S3XwsdCroRmAw1zqEHVQrp/yo6UjHVQfh7kmML5sl46P2iTmygC78LCkuwLH6pcpYhdPW9RmdhTRdWloGgTYKegrQdIJXUO+/0yta8oN1VUqmCfua1bB89V8VnCKl6s1HMlivjbzv+LmpDyjwZVKx19E8ToDfygoRZhIeiWVFr10iCjri5UixfpTPVYtUlIjhZ0sWkpPBgiBigEcRIVDWc/0igHjoR7Kl0qMZE3d27mCwvytdPcL+ptzuA+I6OTAYVdGsBmgZdWIW4e25nSdWzyNDFZQ8ODBAg+2R1QlMUtAnQr1GsCD0MpOEKJEtZ1Gr8fxE9dCD4NNwvhcq06k4djdtxDESPol+NzobJhoZcl05N8VTo2lmG6r37njhLKml30Rnm1Lv03laS0zYFuinEKPhEoqHMr2yyVGmhy68wiAymmj4MGwlZx450KhiaY5MJ0HmnbSp0fmkl8iypyskaWu+V+Sp3SRdWcShFBR4FnVsWr7EQ6K4kVYOG/pdqTRd/DBwEGHQhOU1RgKgP+uNPUzQ+GQ8dgWhok1pBr6S3XZ4lVSUud7Kkj12lfTp84IIN0TZ9IPTh5+qUFqdqarM6BQP/awid8/Kam+6/BMikjMu1C1uoPlQLwthkUJVSjCdKelVxzwGIswwknZtFgp5KV0mlq2Ag5G5iOc5dX+Rh0BXpzXhgSEqJQYD10OUvYaMrjkwJdYJ1iZOmkmZsMhH6bhg9sIKemp4DkaErZ0mlKJLiKq1qimUzTCgoeBx0oMjypsJdDXJqu86rlKFzKbDhl6DaV9dp+G7JqBR3eLaYDCrzyFOh45FZ0vFZUiEgon6aQJlKF5/G46DzqzoXdUgNpRJ9xkuCblLX6qRLHReMlQn6sYqT0cl46LCLOO+mQU+NswAROsRANUtqLDG7V9oYf9Dd/LP203d88mpoWMk/a9dmNmJz9aMKOjQV1WhCrc2KNrxBTr9zWf62wALZTAaVxQPxNOhgbBYBeqWcJTVZrHeX3GjWNlbCg4IzitqPpnLAqGr6YNTAeo9sdIsco4FAdYdRylEQ7vBeCj4ymQAdcu7UFOh9bEgzSzo+S4qNT7NNg5g/FIGJYVh+KKCzZxr3DrIpbiKmgWXo1Ui1JjRs/LgPAFT5WH7p32HLyQTohIuRToI+NosAvVLOkoLxBwPGKuAA/xuWJVyGOfB0rGSxT8TK0FPjm3Id2+siV1bwn+dzVPfJxyYTDTnUa95J0HdXs/iJhlyXoONnSVPz02zWdLOcSRXOQmqVzIPee413VWtSNX0wSoROxuoM4XzofY4b/rvkUuomE6F3/xWNQsdcatU8CxDzN1wxUiS+C6NPk9WWR6a4eSRkksUdUfGkIgpVtYscnY0VlZetGyJCJ5ovRYPaICP0dFTS9ZWh/GSp5LL17hQwQweEC+KP/iQZereo75TJQV0eBFSaPLRQvQL4N6BNVQrJ0SXQ02FsSDCyYpWk674kZ6BFxrILVyk/PoA+Olk6ULydO6WEnnIbS/tE2uhPIkCe5TqYBYw8TSa3QMi390MQY7VxDqIphZFa6Fxpz65PxtM/ibm+gaR39wcgf99cmZDFNuFY9YAUkm4x2U6ZnomBsRpWKIys+lmA1SxIMQvor5IKV+GeJqhUtUliJjEVaiQ607zPSFRLoKca6SRimkCEThWz0mQDhqSLoh3BTmnty9CJpuhSTGTsxLvdSZklvq4uVUQK+GwzwLpVVDNLFA9TfJLi5iPrQFM7JvxQzr6P7kOwY5ZAB1hdvCx9ToTeb7GNCdEI6XDLqjw0dp8M3WYyUb1j1R6t3kxTPcQYKIoIZPGTHqkqZqy5ipA5Bfp6E9Xbo/YCyBLoSFPGKiUIReipRqIrbVJ9bFecQb1bTSZDH25IG/MA9LNctbOAyHAV7dPU6kPBeAFj3tF86JW2YL2q+NpdATrRsk11ldBG6KKDJ0G3m0z6sQNveXQDo3YWOGEWoH2awlqkqwwWX40xj3g+dIh1W1NEvS9Ar7RaXGe8mtMQVWqQdMvJdlIiS95kDozRbr4yccksGu0urRJ9pETuTISHG1i0Ue4lkh5r4impUIcmQIdyxaDaFiF20GOpkYEE3XIy6cf2W6LkogflHUiFUlrxk2YhaazV7vqr6Pf9QdUuHuXdih7rNOjEsAlB2KbBQ68GtcF8g6pYo7O1fSjSgVDw0InlZDIOAoSNvZUeerQzGSP035B+FmFV3wmPTL5KX7Wt/xC3UCM1dNZnqP1WFQ0tIiAkf5XQxQ1iaKDXYlVIGQg6gGibjIhyqQufx2AQtRGSCsKWA9Nk8o8lfd4mZhKliYlH8Y69WOQhs3BFXYPmadxV/h8Dpzi8AH2osAAAAABJRU5ErkJggg==";

const HQ_CITY = "Jakarta";
const NEARBY_CITIES = ["Bogor", "Depok", "Tangerang", "Bekasi"];
const CITIES = ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi", "Bandung", "Yogyakarta", "Solo", "Semarang", "Surabaya", "Malang", "Bali", "Other"];
const CITY_LABELS = { Other: "Lainnya" };
const POSITIONS = [
  { value: "Promoter", label: "Promotor" },
  { value: "Trainer", label: "Trainer" },
  { value: "Supervisor", label: "Supervisor" },
];
const POSITION_LABELS = { Promoter: "Promotor", Trainer: "Trainer", Supervisor: "Supervisor" };
const BRANDS = [
  { value: "Samsung", label: "Samsung" }, { value: "OPPO", label: "OPPO" }, { value: "vivo", label: "vivo" },
  { value: "Xiaomi", label: "Xiaomi" }, { value: "realme", label: "realme" }, { value: "Infinix", label: "Infinix" },
  { value: "Lenovo", label: "Lenovo" }, { value: "Motorola", label: "Motorola" }, { value: "Other", label: "Lainnya" },
];
const BRAND_LABELS = { Other: "Lainnya" };
const EXPERIENCE_BUCKETS = ["<1 Tahun", "1-2 Tahun", "3-5 Tahun", ">5 Tahun"];
const STATUSES = ["New", "Screening", "Interview", "Hired", "Rejected", "Talent Pool"];
const STATUS_LABELS = { New: "Baru", Screening: "Screening", Interview: "Wawancara", Hired: "Diterima", Rejected: "Ditolak", "Talent Pool": "Talent Pool" };

const STATUS_STYLES = {
  New: "bg-slate-100 text-slate-600",
  Screening: "bg-blue-50 text-blue-700",
  Interview: "bg-purple-50 text-purple-700",
  Hired: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-600",
  "Talent Pool": "bg-amber-50 text-amber-700",
};

const TIER_STYLES = {
  A: "bg-gradient-to-r from-indigo-600 to-purple-600 text-white",
  B: "bg-blue-100 text-blue-700",
  C: "bg-slate-100 text-slate-500",
};

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

function generateApplicantId(seq) {
  const year = new Date().getFullYear();
  return `ADSY-${year}-${String(seq).padStart(4, "0")}`;
}

function scoreApplicant(a) {
  let samsung = 0;
  if (a.samsungPromoter === "Yes") {
    if (a.samsungDuration === "3+ Years") samsung = 30;
    else if (a.samsungDuration === "2 Years") samsung = 20;
    else if (a.samsungDuration === "1 Year") samsung = 15;
    else samsung = 8;
  }
  const brandPoints = Math.min(15, (a.brands || []).length * 3);
  const posPoints = { Promoter: 10, Trainer: 15, Supervisor: 20 }[a.position] || 0;
  const availPoints = { Immediately: 15, "2 Weeks": 10, "1 Month": 5, Other: 0 }[a.availability] ?? 0;
  let locPoints = 0;
  let locLabel = "Luar kota";
  if (a.domicile === HQ_CITY) { locPoints = 20; locLabel = "Kota yang sama"; }
  else if (NEARBY_CITIES.includes(a.domicile)) { locPoints = 10; locLabel = "Kota terdekat"; }
  const total = samsung + brandPoints + posPoints + availPoints + locPoints;
  const tier = total >= 80 ? "A" : total >= 60 ? "B" : "C";
  return {
    total,
    tier,
    breakdown: [
      { label: "Pengalaman Samsung", points: samsung, max: 30 },
      { label: "Pengalaman brand", points: brandPoints, max: 15 },
      { label: "Peran ritel", points: posPoints, max: 20 },
      { label: "Ketersediaan", points: availPoints, max: 15 },
      { label: `Lokasi (${locLabel})`, points: locPoints, max: 20 },
    ],
  };
}

function seedApplicants() {
  const names = [
    ["Dewi Kartika", "Jakarta", "Promoter", "Yes", "3+ Years", ["Samsung", "Xiaomi"], "Immediately"],
    ["Rangga Putra", "Bandung", "Trainer", "No", "", ["OPPO", "vivo", "Infinix"], "2 Weeks"],
    ["Siti Amalia", "Bekasi", "Supervisor", "Yes", "2 Years", ["Samsung", "OPPO", "Motorola"], "Immediately"],
    ["Budi Santoso", "Surabaya", "Promoter", "No", "", ["Xiaomi", "realme"], "1 Month"],
    ["Nadia Larasati", "Jakarta", "Trainer", "Yes", "1 Year", ["Samsung"], "Immediately"],
    ["Fajar Ramadhan", "Tangerang", "Promoter", "No", "", ["Lenovo", "Motorola"], "2 Weeks"],
    ["Intan Permata", "Yogyakarta", "Supervisor", "Yes", "3+ Years", ["Samsung", "OPPO", "vivo", "Xiaomi"], "Immediately"],
    ["Hendra Wijaya", "Bali", "Promoter", "No", "", ["realme", "Infinix"], "Other"],
    ["Mega Cahyani", "Depok", "Trainer", "Yes", "2 Years", ["Samsung", "Motorola"], "2 Weeks"],
    ["Yoga Pratama", "Semarang", "Promoter", "No", "", ["Xiaomi"], "1 Month"],
    ["Citra Anindya", "Jakarta", "Supervisor", "Yes", "3+ Years", ["Samsung", "OPPO", "vivo"], "Immediately"],
    ["Doni Kurniawan", "Malang", "Promoter", "No", "", ["Infinix", "realme", "Lenovo"], "2 Weeks"],
  ];
  const statuses = ["New", "New", "Screening", "Interview", "Hired", "New", "Talent Pool", "Rejected", "Screening", "New", "Interview", "New"];
  return names.map((n, i) => {
    const [fullName, domicile, position, samsungPromoter, samsungDuration, brands, availability] = n;
    const base = {
      id: uid(),
      applicantId: generateApplicantId(i + 1),
      fullName,
      whatsapp: "628" + (100000000 + i * 37121).toString().slice(0, 9),
      email: fullName.toLowerCase().replace(" ", ".") + "@example.com",
      tiktok: "",
      domicile,
      position,
      cvFileName: "cv_" + fullName.split(" ")[0].toLowerCase() + ".pdf",
      currentCompany: "PT Retail Mitra " + (i + 1),
      currentPosition: position,
      experience: EXPERIENCE_BUCKETS[i % EXPERIENCE_BUCKETS.length],
      samsungPromoter,
      samsungDuration,
      storeName: samsungPromoter === "Yes" ? "Samsung Experience Store " + domicile : "",
      dealerName: samsungPromoter === "Yes" ? "Erajaya" : "",
      brands,
      employmentStatus: i % 2 === 0 ? "Working" : "Not Working",
      noticePeriod: i % 2 === 0 ? "1 Month" : "",
      availability,
      willingOutside: i % 3 === 0 ? "Yes" : "No",
      specificCities: "",
      status: statuses[i],
      submittedAt: new Date(Date.now() - i * 86400000 * 1.5).toISOString(),
    };
    const s = scoreApplicant(base);
    return { ...base, score: s.total, tier: s.tier, breakdown: s.breakdown };
  });
}

async function loadApplicants() {
  try {
    const res = await window.storage.get("adsy-applicants", true);
    if (res && res.value) return JSON.parse(res.value);
    return null;
  } catch {
    return null;
  }
}

async function saveApplicants(list) {
  try {
    await window.storage.set("adsy-applicants", JSON.stringify(list), true);
  } catch {}
}

function GradientText({ children, className = "" }) {
  return (
    <span className={`bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent ${className}`}>
      {children}
    </span>
  );
}

function ScoreRing({ score, size = 56 }) {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score));
  const offset = c - (pct / 100) * c;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F0" strokeWidth="6" />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke="url(#scoreGrad)"
          strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-semibold text-slate-800">{Math.round(score)}</span>
      </div>
    </div>
  );
}

function Badge({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}

function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 animate-[fadeIn_0.2s_ease]">
      <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
      {message}
    </div>
  );
}

function NavBar({ view, setView, adminAuthed }) {
  const [open, setOpen] = useState(false);
  const items = [
    { key: "landing", label: "Beranda" },
    { key: "apply", label: "Lamar" },
    { key: adminAuthed ? "admin" : "adminLogin", label: "Admin" },
  ];
  return (
    <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button onClick={() => setView("landing")} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm">A</div>
          <span className="font-semibold text-slate-900 tracking-tight">ADSY <span className="text-slate-400 font-normal">Karier</span></span>
        </button>
        <div className="hidden sm:flex items-center gap-1">
          {items.map((it) => (
            <button
              key={it.key}
              onClick={() => setView(it.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                view === it.key || (it.key === "admin" && view === "adminLogin")
                  ? "text-indigo-600 bg-indigo-50"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {it.label}
            </button>
          ))}
          <button
            onClick={() => setView("apply")}
            className="ml-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition-opacity shadow-sm shadow-indigo-200"
          >
            Lamar Sekarang
          </button>
        </div>
        <button className="sm:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="sm:hidden border-t border-slate-200 px-5 py-3 flex flex-col gap-1 bg-white">
          {items.map((it) => (
            <button
              key={it.key}
              onClick={() => { setView(it.key); setOpen(false); }}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Landing({ setView }) {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8 pt-20 pb-24 text-center">
          <img src={LOGO_SRC} alt="PT Adhyata Syandana logo" className="h-20 sm:h-24 w-auto mx-auto mb-8" />
          <Badge className="bg-indigo-50 text-indigo-600 mb-6">
            <Star size={12} /> PT Adhyata Syandana (ADSY)
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
            <GradientText>Formulir Lamaran Kerja</GradientText>
          </h1>
          <div className="mt-6 text-lg text-slate-600 leading-relaxed space-y-4">
            <p>Terima kasih atas minat Anda untuk bergabung bersama PT Adhyata Syandana (ADSY).</p>
            <p>
              Silakan lengkapi formulir di bawah ini dengan data yang benar dan selengkap mungkin
              sesuai petunjuk yang diberikan. Tim rekrutmen kami akan meninjau setiap aplikasi dan
              menghubungi kandidat yang sesuai dengan kebutuhan posisi yang tersedia.
            </p>
            <p>
              Seluruh informasi yang Anda berikan akan dijaga kerahasiaannya dan hanya digunakan oleh
              Tim Rekrutmen PT Adhyata Syandana.
            </p>
            <p>Terima kasih dan semoga sukses!</p>
          </div>
          <div className="mt-9 flex items-center justify-center gap-3 flex-wrap">
            <button
              onClick={() => setView("apply")}
              className="px-6 py-3.5 rounded-xl text-white font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition-opacity shadow-lg shadow-indigo-200 flex items-center gap-2"
            >
              Lamar Sekarang <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 px-8 py-14 text-center relative overflow-hidden">
          <h2 className="text-3xl font-bold text-white tracking-tight">Siap membangun karier ritel Anda?</h2>
          <p className="text-indigo-100 mt-3 max-w-xl mx-auto">Pengisian formulir hanya membutuhkan beberapa menit. Tim kami akan meninjau setiap pengajuan.</p>
          <button
            onClick={() => setView("apply")}
            className="mt-7 px-6 py-3.5 rounded-xl font-medium text-indigo-700 bg-white hover:bg-indigo-50 transition-colors inline-flex items-center gap-2"
          >
            Mulai lamaran Anda <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400">
          <span>PT Adhyata Syandana (ADSY)</span>
          <span>careers.f7ame.com</span>
        </div>
      </footer>
    </div>
  );
}

const FIELD_CLS = "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow";
const LABEL_CLS = "block text-sm font-medium text-slate-700 mb-1.5";

function Field({ label, required, children, hint }) {
  return (
    <div>
      <label className={LABEL_CLS}>{label}{required && <span className="text-red-500 ml-0.5">*</span>}</label>
      {children}
      {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
    </div>
  );
}

function ChipToggle({ options, value, onChange, multi = false }) {
  const norm = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  const isSelected = (v) => (multi ? (value || []).includes(v) : value === v);
  const toggle = (v) => {
    if (multi) {
      const set = new Set(value || []);
      set.has(v) ? set.delete(v) : set.add(v);
      onChange(Array.from(set));
    } else {
      onChange(v);
    }
  };
  return (
    <div className="flex flex-wrap gap-2">
      {norm.map((opt) => (
        <button
          type="button"
          key={opt.value}
          onClick={() => toggle(opt.value)}
          className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors ${
            isSelected(opt.value)
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent"
              : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

const EMPTY_FORM = {
  fullName: "", whatsapp: "", email: "", tiktok: "",
  domicile: "", position: "",
  cvFileName: "",
  currentCompany: "", currentPosition: "", experience: "",
  samsungPromoter: "", storeName: "", dealerName: "", samsungDuration: "",
  brands: [], employmentStatus: "", noticePeriod: "",
  availability: "", willingOutside: "", specificCities: "",
};

function ApplicationForm({ onSubmitted }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(null);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const steps = ["Data pribadi", "Posisi", "Pertanyaan tambahan", "Tinjau"];

  const canNext = useMemo(() => {
    if (step === 0) return form.fullName && form.whatsapp && form.email && form.domicile;
    if (step === 1) return form.position && form.cvFileName && form.experience;
    if (step === 2) return form.samsungPromoter && form.employmentStatus && form.availability && form.willingOutside;
    return true;
  }, [step, form]);

  const handleSubmit = async () => {
    const preview = scoreApplicant(form);
    const list = (await loadApplicants()) || seedApplicants();
    const record = {
      ...form,
      id: uid(),
      applicantId: generateApplicantId(list.length + 1),
      status: "New",
      submittedAt: new Date().toISOString(),
      score: preview.total,
      tier: preview.tier,
      breakdown: preview.breakdown,
    };
    const updated = [record, ...list];
    await saveApplicants(updated);
    setSubmitted(record);
    onSubmitted && onSubmitted();
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-5 py-24 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={30} className="text-indigo-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Terima kasih telah melamar</h1>
        <p className="text-slate-500 mt-3 leading-relaxed">
          Tim rekrutmen kami akan meninjau lamaran Anda. Anda dapat menggunakan ID pelamar
          di bawah ini untuk komunikasi selanjutnya.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-xs text-slate-400">ID Pelamar</span>
          <span className="font-mono text-sm font-semibold text-slate-800">{submitted.applicantId}</span>
        </div>
        <button
          onClick={() => { setSubmitted(null); setForm(EMPTY_FORM); setStep(0); }}
          className="mt-8 mx-auto flex items-center gap-1.5 text-sm text-indigo-600 font-medium"
        >
          Kirim lamaran lain
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-12">
      <h1 className="text-2xl font-bold text-slate-900 mb-1">Lamar ke ADSY</h1>
      <p className="text-sm text-slate-500 mb-8">Butuh sekitar 5 menit untuk menyelesaikan.</p>

      <div className="flex items-center gap-2 mb-10">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div className="flex flex-col items-center gap-1.5 flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                  i < step ? "bg-indigo-600 text-white" : i === step ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white" : "bg-slate-100 text-slate-400"
                }`}
              >
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-[11px] text-center leading-tight ${i === step ? "text-slate-800 font-medium" : "text-slate-400"}`}>{s}</span>
            </div>
            {i < steps.length - 1 && <div className={`h-0.5 flex-1 -mt-5 ${i < step ? "bg-indigo-500" : "bg-slate-100"}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
        {step === 0 && (
          <div className="space-y-5">
            <Field label="Nama Lengkap" required>
              <input className={FIELD_CLS} value={form.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="Nama lengkap Anda" />
            </Field>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Nomor WhatsApp" required>
                <input className={FIELD_CLS} value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="628xxxxxxxxxx" />
              </Field>
              <Field label="Alamat email" required>
                <input className={FIELD_CLS} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
              </Field>
            </div>
            <Field label="Tiktok">
              <input className={FIELD_CLS} value={form.tiktok} onChange={(e) => set("tiktok", e.target.value)} placeholder="@username" />
            </Field>
            <Field label="Domisili saat ini" required>
              <select className={FIELD_CLS} value={form.domicile} onChange={(e) => set("domicile", e.target.value)}>
                <option value="">Pilih kota</option>
                {CITIES.map((c) => <option key={c} value={c}>{CITY_LABELS[c] || c}</option>)}
              </select>
            </Field>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <Field label="Posisi yang dilamar" required>
              <ChipToggle options={POSITIONS} value={form.position} onChange={(v) => set("position", v)} />
            </Field>
            <Field label="Unggah CV" required hint="Hanya PDF, maksimal 5MB">
              <label className={`${FIELD_CLS} flex items-center justify-between cursor-pointer text-slate-500`}>
                <span className="truncate">{form.cvFileName || "Pilih file PDF"}</span>
                <Upload size={16} />
                <input type="file" accept="application/pdf" className="hidden" onChange={(e) => set("cvFileName", e.target.files?.[0]?.name || "")} />
              </label>
            </Field>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Perusahaan saat ini">
                <input className={FIELD_CLS} value={form.currentCompany} onChange={(e) => set("currentCompany", e.target.value)} placeholder="Nama perusahaan" />
              </Field>
              <Field label="Jabatan saat ini">
                <input className={FIELD_CLS} value={form.currentPosition} onChange={(e) => set("currentPosition", e.target.value)} placeholder="Jabatan" />
              </Field>
            </div>
            <Field label="Total pengalaman kerja" required>
              <ChipToggle options={EXPERIENCE_BUCKETS} value={form.experience} onChange={(v) => set("experience", v)} />
            </Field>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <Field label="Apakah Anda pernah bekerja sebagai Promotor Samsung?" required>
              <ChipToggle options={[{ value: "Yes", label: "Ya" }, { value: "No", label: "Tidak" }]} value={form.samsungPromoter} onChange={(v) => set("samsungPromoter", v)} />
            </Field>
            {form.samsungPromoter === "Yes" && (
              <div className="grid sm:grid-cols-2 gap-5 pl-4 border-l-2 border-indigo-100">
                <Field label="Nama toko">
                  <input className={FIELD_CLS} value={form.storeName} onChange={(e) => set("storeName", e.target.value)} />
                </Field>
                <Field label="Nama dealer">
                  <input className={FIELD_CLS} value={form.dealerName} onChange={(e) => set("dealerName", e.target.value)} />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Durasi">
                    <ChipToggle options={[{ value: "1 Year", label: "1 Tahun" }, { value: "2 Years", label: "2 Tahun" }, { value: "3+ Years", label: "3+ Tahun" }]} value={form.samsungDuration} onChange={(v) => set("samsungDuration", v)} />
                  </Field>
                </div>
              </div>
            )}
            {form.samsungPromoter === "No" && (
              <div className="pl-4 border-l-2 border-indigo-100">
                <Field label="Brand apa saja yang pernah Anda tangani?">
                  <ChipToggle options={BRANDS} value={form.brands} onChange={(v) => set("brands", v)} multi />
                </Field>
              </div>
            )}
            {form.samsungPromoter === "Yes" && (
              <Field label="Brand lain yang pernah Anda tangani">
                <ChipToggle options={BRANDS} value={form.brands} onChange={(v) => set("brands", v)} multi />
              </Field>
            )}
            <Field label="Status pekerjaan saat ini" required>
              <ChipToggle options={[{ value: "Working", label: "Bekerja" }, { value: "Not Working", label: "Tidak Bekerja" }]} value={form.employmentStatus} onChange={(v) => set("employmentStatus", v)} />
            </Field>
            {form.employmentStatus === "Working" && (
              <Field label="Masa pemberitahuan (notice period)">
                <input className={FIELD_CLS} value={form.noticePeriod} onChange={(e) => set("noticePeriod", e.target.value)} placeholder="misal 1 Bulan" />
              </Field>
            )}
            <Field label="Kapan Anda bisa mulai bekerja?" required>
              <ChipToggle options={[{ value: "Immediately", label: "Segera" }, { value: "2 Weeks", label: "2 Minggu" }, { value: "1 Month", label: "1 Bulan" }, { value: "Other", label: "Lainnya" }]} value={form.availability} onChange={(v) => set("availability", v)} />
            </Field>
            <Field label="Bersedia ditempatkan di luar domisili jika diperlukan?" required>
              <ChipToggle options={[{ value: "Yes", label: "Ya" }, { value: "No", label: "Tidak" }, { value: "Specific Cities Only", label: "Kota Tertentu Saja" }]} value={form.willingOutside} onChange={(v) => set("willingOutside", v)} />
            </Field>
            {form.willingOutside === "Specific Cities Only" && (
              <Field label="Sebutkan kota">
                <input className={FIELD_CLS} value={form.specificCities} onChange={(e) => set("specificCities", e.target.value)} placeholder="misal Bandung, Surabaya" />
              </Field>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <ScoreRing score={scoreApplicant(form).total} size={64} />
              <div>
                <p className="text-sm text-slate-500">Perkiraan skor ATS</p>
                <p className="font-semibold text-slate-800">{scoreApplicant(form).total} / 100 &middot; Tingkat {scoreApplicant(form).tier}</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <SummaryRow label="Nama" value={form.fullName} />
              <SummaryRow label="WhatsApp" value={form.whatsapp} />
              <SummaryRow label="Email" value={form.email} />
              <SummaryRow label="Domisili" value={form.domicile} />
              <SummaryRow label="Posisi" value={POSITION_LABELS[form.position] || form.position} />
              <SummaryRow label="Pengalaman" value={form.experience} />
              <SummaryRow label="Promotor Samsung" value={form.samsungPromoter === "Yes" ? "Ya" : form.samsungPromoter === "No" ? "Tidak" : ""} />
              <SummaryRow label="Ketersediaan" value={form.availability} />
              <SummaryRow label="CV" value={form.cvFileName} />
              <SummaryRow label="Brand yang ditangani" value={(form.brands || []).map((b) => BRAND_LABELS[b] || b).join(", ") || "-"} />
            </div>
            <p className="text-xs text-slate-400">Dengan mengirimkan formulir ini, Anda menyatakan bahwa informasi di atas sudah benar.</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-6">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 disabled:opacity-0 flex items-center gap-1.5"
        >
          <ChevronLeft size={16} /> Kembali
        </button>
        {step < steps.length - 1 ? (
          <button
            onClick={() => canNext && setStep((s) => s + 1)}
            disabled={!canNext}
            className="px-6 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 disabled:opacity-40 flex items-center gap-1.5"
          >
            Lanjutkan <ChevronRight size={16} />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center gap-1.5"
          >
            Kirim lamaran <CheckCircle2 size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between py-1.5 border-b border-slate-100">
      <span className="text-slate-400">{label}</span>
      <span className="text-slate-800 font-medium text-right">{value || "-"}</span>
    </div>
  );
}

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div className="max-w-sm mx-auto px-5 py-24">
      <div className="text-center mb-8">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold mx-auto mb-4">A</div>
        <h1 className="text-xl font-bold text-slate-900">Masuk Admin</h1>
        <p className="text-sm text-slate-500 mt-1">Masuk ke dashboard rekrutmen ADSY.</p>
      </div>
      <div className="space-y-4">
        <Field label="Email">
          <input className={FIELD_CLS} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@f7ame.com" />
        </Field>
        <Field label="Kata sandi">
          <input className={FIELD_CLS} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </Field>
        <button
          onClick={onLogin}
          className="w-full py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 mt-2"
        >
          Masuk
        </button>
        <p className="text-xs text-center text-slate-400">Prototipe demo &mdash; kredensial apa pun akan berfungsi. Versi produksi menggunakan autentikasi Supabase.</p>
      </div>
    </div>
  );
}

const CHART_COLORS = ["#4F46E5", "#7C3AED", "#9333EA", "#C026D3", "#6366F1", "#A855F7"];

function KpiCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="p-4 rounded-2xl bg-white border border-slate-200">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-400 font-medium">{label}</span>
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${accent || "bg-indigo-50 text-indigo-600"}`}>
          <Icon size={14} />
        </div>
      </div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function AdminDashboard({ applicants, setApplicants, onLogout }) {
  const [query, setQuery] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState("");

  const filtered = useMemo(() => {
    return applicants.filter((a) => {
      const q = query.toLowerCase();
      const matchesQuery = !q || [a.fullName, a.whatsapp, a.domicile, a.currentCompany, a.storeName, ...(a.brands || [])]
        .join(" ").toLowerCase().includes(q);
      const matchesCity = !cityFilter || a.domicile === cityFilter;
      const matchesStatus = !statusFilter || a.status === statusFilter;
      return matchesQuery && matchesCity && matchesStatus;
    });
  }, [applicants, query, cityFilter, statusFilter]);

  const kpis = useMemo(() => {
    const today = new Date().toDateString();
    const total = applicants.length;
    const todayCount = applicants.filter((a) => new Date(a.submittedAt).toDateString() === today).length;
    const samsungCount = applicants.filter((a) => a.samsungPromoter === "Yes").length;
    const motorolaCount = applicants.filter((a) => (a.brands || []).includes("Motorola")).length;
    const readyCount = applicants.filter((a) => a.availability === "Immediately").length;
    const avgScore = total ? Math.round(applicants.reduce((s, a) => s + a.score, 0) / total) : 0;
    return { total, todayCount, samsungCount, motorolaCount, readyCount, avgScore };
  }, [applicants]);

  const byCity = useMemo(() => {
    const m = {};
    applicants.forEach((a) => { m[a.domicile] = (m[a.domicile] || 0) + 1; });
    return Object.entries(m).map(([city, count]) => ({ city, count })).sort((a, b) => b.count - a.count).slice(0, 8);
  }, [applicants]);

  const byBrand = useMemo(() => {
    const m = {};
    applicants.forEach((a) => (a.brands || []).forEach((b) => { m[b] = (m[b] || 0) + 1; }));
    if (applicants.some((a) => a.samsungPromoter === "Yes")) {
      m["Samsung"] = (m["Samsung"] || 0) + applicants.filter((a) => a.samsungPromoter === "Yes").length;
    }
    return Object.entries(m).map(([brand, count]) => ({ brand, count })).sort((a, b) => b.count - a.count);
  }, [applicants]);

  const byPosition = useMemo(() => {
    const m = {};
    applicants.forEach((a) => { m[a.position] = (m[a.position] || 0) + 1; });
    return Object.entries(m).map(([position, count]) => ({ position: POSITION_LABELS[position] || position, count }));
  }, [applicants]);

  const byStatus = useMemo(() => {
    const m = {};
    applicants.forEach((a) => { m[a.status] = (m[a.status] || 0) + 1; });
    return Object.entries(m).map(([status, count]) => ({ status: STATUS_LABELS[status] || status, count }));
  }, [applicants]);

  const updateStatus = async (id, status) => {
    const updated = applicants.map((a) => (a.id === id ? { ...a, status } : a));
    setApplicants(updated);
    await saveApplicants(updated);
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  const exportCsv = () => {
    const headers = ["ID Pelamar", "Nama", "WhatsApp", "Email", "Kota", "Posisi", "Brand", "Samsung", "Skor", "Tingkat", "Status", "Tanggal Kirim"];
    const rows = filtered.map((a) => [
      a.applicantId, a.fullName, a.whatsapp, a.email, a.domicile, POSITION_LABELS[a.position] || a.position,
      (a.brands || []).join("|"), a.samsungPromoter === "Yes" ? "Ya" : "Tidak", a.score, a.tier, STATUS_LABELS[a.status] || a.status,
      new Date(a.submittedAt).toLocaleDateString("id-ID"),
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "adsy-pelamar.csv";
    link.click();
    URL.revokeObjectURL(url);
    setToast("CSV berhasil diekspor");
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8">
      {toast && <Toast message={toast} onDone={() => setToast("")} />}
      <div className="flex items-center justify-between mb-7">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2"><LayoutDashboard size={20} className="text-indigo-600" /> Dashboard rekrutmen</h1>
          <p className="text-sm text-slate-500 mt-0.5">PT Adhyata Syandana (ADSY)</p>
        </div>
        <button onClick={onLogout} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 px-3 py-2 rounded-lg hover:bg-slate-50">
          <LogOut size={15} /> Keluar
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        <KpiCard icon={Users} label="Total pelamar" value={kpis.total} />
        <KpiCard icon={Calendar} label="Hari ini" value={kpis.todayCount} accent="bg-purple-50 text-purple-600" />
        <KpiCard icon={Smartphone} label="Promotor Samsung" value={kpis.samsungCount} accent="bg-blue-50 text-blue-600" />
        <KpiCard icon={Smartphone} label="Pengalaman Motorola" value={kpis.motorolaCount} accent="bg-amber-50 text-amber-600" />
        <KpiCard icon={UserCheck} label="Siap bergabung" value={kpis.readyCount} accent="bg-emerald-50 text-emerald-600" />
        <KpiCard icon={Percent} label="Rata-rata skor ATS" value={kpis.avgScore} accent="bg-indigo-50 text-indigo-600" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <div className="p-5 rounded-2xl bg-white border border-slate-200">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Pelamar berdasarkan kota</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={byCity}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="city" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip cursor={{ fill: "#F8FAFC" }} contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", fontSize: 12 }} />
              <Bar dataKey="count" fill="#4F46E5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Pelamar berdasarkan pengalaman brand</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={byBrand}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="brand" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip cursor={{ fill: "#F8FAFC" }} contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", fontSize: 12 }} />
              <Bar dataKey="count" fill="#9333EA" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Pelamar berdasarkan posisi</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={byPosition} dataKey="count" nameKey="position" cx="50%" cy="50%" outerRadius={72} label={(e) => e.position}>
                {byPosition.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Pelamar berdasarkan status</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={byStatus} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={72} label={(e) => e.status}>
                {byStatus.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Cari nama, whatsapp, brand, toko..."
              value={query} onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select className="px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-600" value={cityFilter} onChange={(e) => setCityFilter(e.target.value)}>
            <option value="">Semua kota</option>
            {CITIES.map((c) => <option key={c} value={c}>{CITY_LABELS[c] || c}</option>)}
          </select>
          <select className="px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-600" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">Semua status</option>
            {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s] || s}</option>)}
          </select>
          <button onClick={exportCsv} className="ml-auto flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-sm text-slate-600 hover:bg-slate-50">
            <Download size={14} /> Ekspor Excel
          </button>
          <button onClick={() => setToast("Ekspor PDF membutuhkan backend — segera hadir")} className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-sm text-slate-600 hover:bg-slate-50">
            <FileText size={14} /> Ekspor PDF
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-400 border-b border-slate-100">
                <th className="px-4 py-3 font-medium">Pelamar</th>
                <th className="px-4 py-3 font-medium">Kota</th>
                <th className="px-4 py-3 font-medium">Posisi</th>
                <th className="px-4 py-3 font-medium">Brand</th>
                <th className="px-4 py-3 font-medium">Skor</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id} className="border-b border-slate-50 hover:bg-slate-50/60">
                  <td className="px-4 py-3">
                    <button onClick={() => setSelected(a)} className="text-left">
                      <p className="font-medium text-slate-800">{a.fullName}</p>
                      <p className="text-xs text-slate-400 font-mono">{a.applicantId}</p>
                    </button>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{a.domicile}</td>
                  <td className="px-4 py-3 text-slate-500">{POSITION_LABELS[a.position] || a.position}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs max-w-[160px] truncate">{(a.brands || []).join(", ") || (a.samsungPromoter === "Yes" ? "Samsung" : "-")}</td>
                  <td className="px-4 py-3">
                    <Badge className={TIER_STYLES[a.tier]}>{a.score} &middot; {a.tier}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={a.status}
                      onChange={(e) => updateStatus(a.id, e.target.value)}
                      className={`text-xs font-medium rounded-full px-2.5 py-1 border-0 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${STATUS_STYLES[a.status]}`}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s] || s}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => setSelected(a)} className="text-slate-400 hover:text-indigo-600">
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-slate-400 text-sm">Tidak ada pelamar yang cocok dengan filter Anda.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && <CandidateProfile applicant={selected} onClose={() => setSelected(null)} onStatusChange={updateStatus} />}
    </div>
  );
}

function CandidateProfile({ applicant: a, onClose, onStatusChange }) {
  const [copied, setCopied] = useState(false);
  const timeline = ["New", "Screening", "Interview", "Hired"];
  const currentIdx = timeline.indexOf(a.status);
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/30" onClick={onClose}>
      <div className="w-full max-w-md bg-white h-full overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{a.fullName}</h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">{a.applicantId}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><X size={20} /></button>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 mb-6">
          <ScoreRing score={a.score} size={64} />
          <div>
            <p className="text-sm text-slate-500">ATS score</p>
            <Badge className={TIER_STYLES[a.tier] + " mt-1"}>Tier {a.tier} Talent</Badge>
          </div>
        </div>

        <div className="space-y-1.5 mb-6">
          {(a.breakdown || []).map((b) => (
            <div key={b.label} className="flex items-center gap-2">
              <span className="text-xs text-slate-500 w-36 shrink-0">{b.label}</span>
              <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: `${(b.points / b.max) * 100}%` }} />
              </div>
              <span className="text-xs font-medium text-slate-600 w-10 text-right">{b.points}/{b.max}</span>
            </div>
          ))}
        </div>

        {a.status !== "Rejected" && (
          <div className="mb-6">
            <p className="text-xs font-medium text-slate-400 mb-3">Application status</p>
            <div className="flex items-center">
              {timeline.map((t, i) => (
                <React.Fragment key={t}>
                  <div className="flex flex-col items-center gap-1">
                    <div className={`w-2.5 h-2.5 rounded-full ${i <= currentIdx ? "bg-indigo-600" : "bg-slate-200"}`} />
                    <span className={`text-[10px] ${i <= currentIdx ? "text-slate-700 font-medium" : "text-slate-400"}`}>{t}</span>
                  </div>
                  {i < timeline.length - 1 && <div className={`flex-1 h-0.5 mb-4 ${i < currentIdx ? "bg-indigo-600" : "bg-slate-200"}`} />}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-3 text-sm mb-6">
          <ProfileRow icon={Smartphone} label="Whatsapp" value={a.whatsapp} />
          <ProfileRow icon={MapPin} label="Domicile" value={a.domicile} />
          <ProfileRow icon={Briefcase} label="Position" value={a.position} />
          <ProfileRow icon={Building2} label="Current company" value={a.currentCompany || "-"} />
          <ProfileRow icon={Clock} label="Availability" value={a.availability} />
          <ProfileRow icon={FileText} label="CV" value={a.cvFileName} action="View CV" />
        </div>

        <div>
          <p className="text-xs font-medium text-slate-400 mb-2">Change status</p>
          <select
            value={a.status}
            onChange={(e) => onStatusChange(a.id, e.target.value)}
            className={`w-full text-sm font-medium rounded-lg px-3 py-2.5 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400`}
          >
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}

function ProfileRow({ icon: Icon, label, value, action }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-50">
      <div className="flex items-center gap-2.5 text-slate-500">
        <Icon size={15} />
        <span>{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-slate-800 font-medium truncate max-w-[140px]">{value}</span>
        {action && <span className="text-xs text-indigo-600 font-medium">{action}</span>}
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("landing");
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [applicants, setApplicants] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      let list = await loadApplicants();
      if (!list) {
        list = seedApplicants();
        await saveApplicants(list);
      }
      setApplicants(list);
      setReady(true);
    })();
  }, []);

  const refreshApplicants = useCallback(async () => {
    const list = await loadApplicants();
    if (list) setApplicants(list);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900" style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif" }}>
      <NavBar view={view} setView={setView} adminAuthed={adminAuthed} />
      {view === "landing" && <Landing setView={setView} />}
      {view === "apply" && <ApplicationForm onSubmitted={refreshApplicants} />}
      {view === "adminLogin" && <AdminLogin onLogin={() => { setAdminAuthed(true); setView("admin"); }} />}
      {view === "admin" && ready && (
        <AdminDashboard applicants={applicants} setApplicants={setApplicants} onLogout={() => { setAdminAuthed(false); setView("landing"); }} />
      )}
    </div>
  );
}
